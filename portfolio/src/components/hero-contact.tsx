import { useState } from "react";
import { Copy, MessageCircle } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export function HeroContact() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="hero-contact">
      <div className="hero-contact__actions">
        <button type="button" className="action-link action-link--secondary" onClick={copyEmail}>
          <Copy size={16} aria-hidden="true" />
          Email
        </button>
        <a className="action-link action-link--secondary" href={portfolio.whatsApp}>
          <MessageCircle size={16} aria-hidden="true" />
          WhatsApp
        </a>
      </div>
      <p className="hero-contact__status" role="status">
        {status === "copied" && "Email copied"}
        {status === "failed" && <>Couldn’t copy. Email: <a className="text-link" href={`mailto:${portfolio.email}`}>{portfolio.email}</a></>}
      </p>
    </div>
  );
}
