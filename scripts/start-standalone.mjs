import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const standaloneNext = path.join(standalone, ".next");

await mkdir(standaloneNext, { recursive: true });
await cp(path.join(root, ".next", "static"), path.join(standaloneNext, "static"), { recursive: true });
await cp(path.join(root, "public"), path.join(standalone, "public"), { recursive: true });

const server = spawn(process.execPath, ["server.js"], {
  cwd: standalone,
  env: process.env,
  stdio: "inherit",
});

server.on("error", (error) => {
  console.error("Could not start the Next.js standalone server.", error);
  process.exitCode = 1;
});
server.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
