import { useState } from "react";
import { ArrowDown, Copy, MousePointerClick } from "lucide-react";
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
      <div className="home-intro__actions">
        <a className="action-link" href="#work">View selected work <ArrowDown size={16} aria-hidden="true" /></a>
        <a className="hero-contact__copy" href="#vibe-coding"><MousePointerClick size={17} aria-hidden="true" />Try journal prototypes</a>
        <button type="button" className="hero-contact__copy" onClick={copyEmail}>
          <Copy size={16} aria-hidden="true" />
          Copy email
        </button>
      </div>
      <p className="hero-contact__status" role="status">
        {status === "copied" && "Email copied"}
        {status === "failed" && <>Couldn’t copy. Email: <a className="underline" href={`mailto:${portfolio.email}`}>{portfolio.email}</a></>}
      </p>
    </div>
  );
}
