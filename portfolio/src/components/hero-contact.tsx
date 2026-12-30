import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export function HeroContact() {
  return (
    <div className="home-intro__actions">
      <a className="action-link" href="#work">View selected work <ArrowDown size={16} aria-hidden="true" /></a>
      <a className="action-link action-link--secondary" href="#contact">Let’s connect <Mail size={16} aria-hidden="true" /></a>
    </div>
  );
}

const channels = [
  ["LinkedIn", portfolio.linkedIn],
  ["WhatsApp", portfolio.whatsApp],
  ["Telegram", portfolio.telegram],
] as const;

export function Contact() {
  const methods = useRef<HTMLUListElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    const list = methods.current;
    if (!list || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .55 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Array.from(list.children).forEach((item, index) => {
        item.animate(
          [{ opacity: .55, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, delay: index * 85, fill: "backwards", easing: "ease-out" },
        );
      });
    }, { threshold: .55 });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (status === "idle") return;
    const reset = window.setTimeout(() => setStatus("idle"), 3200);
    return () => window.clearTimeout(reset);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <p className="home-kicker">Contact</p>
      <h2 className="section-title" id="contact-title">Let’s connect</h2>
      <p>I’d welcome a conversation about senior product design roles, especially where research, interaction design and shared systems meet.</p>
      <ul className="contact-methods" ref={methods} aria-label="Contact channels">
        <li>
          <a href={`mailto:${portfolio.email}`}><Mail size={17} aria-hidden="true" />{portfolio.email}</a>
          <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
            {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
          </button>
          <span role="status">{status === "copied" ? "Email copied" : status === "failed" ? "Select the email address above to copy it." : ""}</span>
        </li>
        {channels.map(([label, href]) => (
          <li key={label}><a href={href}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a></li>
        ))}
      </ul>
      <h3 className="profile-heading" id="profiles-title">Design and code</h3>
      <ul className="contact-links" aria-labelledby="profiles-title">
        <li><a className="text-link" href={portfolio.dribbble}>Dribbble</a></li>
        <li><a className="text-link" href={portfolio.gitHub}>GitHub</a></li>
      </ul>
    </section>
  );
}
