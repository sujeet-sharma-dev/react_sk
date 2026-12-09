import { useRef, useState, type ReactNode } from "react";

type CodeBlockProps = {
  className: string;
  children: ReactNode;
};

function CodeBlock({ className, children }: CodeBlockProps) {
  const codeRef = useRef<HTMLPreElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyCode() {
    const code = codeRef.current?.textContent;
    if (code === undefined) {
      setCopyState("error");
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch (error) {
      console.error("Could not copy code to clipboard.", error);
      setCopyState("error");
    }
  }

  return (
    <div className="code-copy-wrap">
      <button
        aria-label={copyState === "copied" ? "Code copied" : "Copy code"}
        className="code-copy-button"
        onClick={() => void copyCode()}
        type="button"
      >
        {copyState === "copied" ? "Copied!" : copyState === "error" ? "Retry" : "Copy"}
      </button>
      <pre className={className} ref={codeRef}><code>{children}</code></pre>
      {copyState === "error" && <span className="code-copy-error" role="status">Copy nahi hua. Dobara try karo.</span>}
    </div>
  );
}

export default CodeBlock;
