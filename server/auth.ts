import "dotenv/config";
import { randomBytes } from "node:crypto";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { SQLiteAuthStore } from "./auth-store.js";

const SESSION_COOKIE = "codesathi_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function normalizePhone(value: string): string | null {
  const digits = value.trim().replace(/[\s()-]/g, "").replace(/^\+/, "");
  if (/^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  if (/^91[6-9]\d{9}$/.test(digits)) return digits;
  return null;
}

function getStringField(value: unknown, field: string): string | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const fieldValue = (value as Record<string, unknown>)[field];
  return typeof fieldValue === "string" ? fieldValue.trim() : null;
}

const authKey = process.env.MSG91_AUTH_KEY?.trim();
const templateId = process.env.MSG91_TEMPLATE_ID?.trim();
const ownerPhone = process.env.AUTH_OWNER_PHONE
  ? normalizePhone(process.env.AUTH_OWNER_PHONE)
  : null;
const profileName = process.env.PROFILE_NAME?.trim() || "Mr Sujit Sharma";
const databasePath = process.env.SQLITE_DB_PATH?.trim() || "./data/codesathi.sqlite";
const port = Number(process.env.PORT ?? "3001");
const msg91Config = authKey && templateId && ownerPhone
  ? { authKey, templateId, ownerPhone }
  : null;
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  console.error("PORT must be a whole number between 1 and 65535.");
  process.exit(1);
}
if (!msg91Config) {
  console.warn("MSG91 OTP login is disabled until its credentials are configured in .env.");
}

const appOrigin = new URL(
  process.env.APP_ORIGIN?.trim() || "http://127.0.0.1:5173",
).origin;
const authStore = new SQLiteAuthStore(databasePath);
const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "4kb" }));

app.use((req, res, next) => {
  if (req.path.startsWith("/api/auth/") && req.method === "POST") {
    if (req.get("origin") !== appOrigin) {
      res.status(403).json({ message: "Request origin is not allowed." });
      return;
    }
  }
  next();
});

const sendOtpLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many OTP requests. Please try again later." },
});

const verifyOtpLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many verification attempts. Please try again later." },
});

function isProviderSuccess(payload: unknown): boolean {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "type" in payload &&
    payload.type === "success"
  );
}

async function readProviderPayload(response: globalThis.Response): Promise<unknown> {
  const responseText = await response.text();
  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    throw new Error("MSG91 returned an invalid response.");
  }
}

function createSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

function readSessionToken(req: express.Request): string | null {
  const cookie = req.headers.cookie
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);
  return cookie && /^[A-Za-z0-9_-]{43}$/.test(cookie) ? cookie : null;
}

function setSessionCookie(res: express.Response, token: string): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}${secure}`,
  );
}

function clearSessionCookie(res: express.Response): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`,
  );
}

function maskedPhone(phone: string): string {
  return `+91 ••••• ${phone.slice(-4)}`;
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, storage: "sqlite", otpConfigured: msg91Config !== null });
});

app.get("/api/auth/me", (req, res) => {
  const token = readSessionToken(req);
  if (!token) {
    res.status(401).json({ message: "Not logged in." });
    return;
  }
  try {
    const user = authStore.getSessionUser(token, Math.floor(Date.now() / 1000));
    if (!user) {
      res.status(401).json({ message: "Not logged in." });
      return;
    }
    res.json({ user: { name: user.name, phone: maskedPhone(user.phone) } });
  } catch (error) {
    console.error("Could not read the login session from SQLite.", error);
    res.status(500).json({ message: "Login session database mein read nahi ho saka." });
  }
});

app.post("/api/auth/send-otp", sendOtpLimit, async (req, res) => {
  if (!msg91Config) {
    res.status(503).json({ message: "OTP login ke liye .env mein MSG91 settings configure karein." });
    return;
  }

  const phoneInput = getStringField(req.body, "phone");
  const phone = phoneInput ? normalizePhone(phoneInput) : null;
  if (!phone) {
    res.status(400).json({ message: "Enter a valid Indian mobile number." });
    return;
  }
  if (phone !== msg91Config.ownerPhone) {
    res.status(403).json({ message: "This app is configured for a different phone number." });
    return;
  }

  const otpUrl = new URL("https://control.msg91.com/api/v5/otp");
  otpUrl.searchParams.set("template_id", msg91Config.templateId);
  otpUrl.searchParams.set("mobile", phone);

  try {
    const providerResponse = await fetch(otpUrl, {
      method: "POST",
      headers: { authkey: msg91Config.authKey, Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });
    const payload = await readProviderPayload(providerResponse);
    if (!providerResponse.ok || !isProviderSuccess(payload)) {
      console.error("MSG91 OTP send failed with HTTP status", providerResponse.status);
      res.status(502).json({ message: "OTP send nahi ho saka. MSG91 settings check karein." });
      return;
    }
    res.json({ message: "OTP bhej diya gaya hai." });
  } catch (error) {
    console.error(
      "MSG91 OTP send request failed.",
      error instanceof Error ? error.message : "Unknown provider error.",
    );
    res.status(502).json({ message: "MSG91 se connect nahi ho saka. Dobara try karein." });
  }
});

app.post("/api/auth/verify-otp", verifyOtpLimit, async (req, res) => {
  if (!msg91Config) {
    res.status(503).json({ message: "OTP login ke liye .env mein MSG91 settings configure karein." });
    return;
  }

  const phoneInput = getStringField(req.body, "phone");
  const phone = phoneInput ? normalizePhone(phoneInput) : null;
  const otp = getStringField(req.body, "otp");
  if (!phone || phone !== msg91Config.ownerPhone || !otp || !/^\d{4,9}$/.test(otp)) {
    res.status(400).json({ message: "Mobile number ya OTP sahi nahi hai." });
    return;
  }

  const verifyUrl = new URL("https://control.msg91.com/api/v5/otp/verify");
  verifyUrl.searchParams.set("mobile", phone);
  verifyUrl.searchParams.set("otp", otp);

  let providerResponse: globalThis.Response;
  let payload: unknown;
  try {
    providerResponse = await fetch(verifyUrl, {
      method: "GET",
      headers: { authkey: msg91Config.authKey, Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });
    payload = await readProviderPayload(providerResponse);
  } catch (error) {
    console.error(
      "MSG91 OTP verification request failed.",
      error instanceof Error ? error.message : "Unknown provider error.",
    );
    res.status(502).json({ message: "MSG91 se connect nahi ho saka. Dobara try karein." });
    return;
  }

  if (!providerResponse.ok) {
    console.error("MSG91 OTP verification failed with HTTP status", providerResponse.status);
    res.status(502).json({ message: "OTP verify nahi ho saka. Dobara try karein." });
    return;
  }
  if (!isProviderSuccess(payload)) {
    res.status(401).json({ message: "OTP galat ya expire ho gaya hai." });
    return;
  }

  const now = Math.floor(Date.now() / 1000);
  const token = createSessionToken();
  try {
    const user = authStore.startSession(
      phone,
      profileName,
      token,
      now,
      now + SESSION_MAX_AGE_SECONDS,
    );
    setSessionCookie(res, token);
    res.json({ user: { name: user.name, phone: maskedPhone(user.phone) } });
  } catch (error) {
    console.error("Could not save the verified login in SQLite.", error);
    res.status(500).json({ message: "OTP verify hua, lekin login data SQLite mein save nahi hua." });
  }
});

app.post("/api/auth/logout", (req, res) => {
  const token = readSessionToken(req);
  try {
    if (token) authStore.revokeSession(token);
    clearSessionCookie(res);
    res.json({ message: "Logged out." });
  } catch (error) {
    console.error("Could not revoke the login session in SQLite.", error);
    res.status(500).json({ message: "Logout session SQLite se clear nahi ho saka." });
  }
});

app.listen(port, "127.0.0.1", () => {
  console.log(`CodeSathi auth API listening on http://127.0.0.1:${port}`);
});
