"use client";

import { useState } from "react";
import styles from "./CopyEmailButton.module.css";

const EMAIL = "jeter.weng.contact@gmail.com";

export default function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button type="button" className={[styles.link, className].filter(Boolean).join(" ")} onClick={handleClick}>
      {copied ? "✓ Copied!" : "→ Copy Email"}
    </button>
  );
}
