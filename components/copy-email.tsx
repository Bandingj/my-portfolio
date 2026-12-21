"use client";
import { useState } from "react";
import { Clipboard } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy is unavailable. You can select the email address above.");
    }
  }

  return <div className="copy-email">
    <button className="text-link" type="button" onClick={copy}><Clipboard size={16} aria-hidden /> Copy email address</button>
    <p role="status">{status}</p>
  </div>;
}
