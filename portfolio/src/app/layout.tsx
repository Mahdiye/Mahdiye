import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { portfolio } from "@/lib/portfolio";
import { sitePath } from "@/lib/site-path";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="shell site-header__inner">
          <a href={sitePath("/")} className="site-name">{portfolio.name}</a>
          <nav aria-label="Primary">
            <a href={sitePath("/#work")}>Work</a>
            <a href={sitePath("/#about")}>About</a>
            <a href={sitePath("/#contact")} className="site-header__contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <span>{portfolio.name}</span>
          <a href={sitePath("/#work")} className="text-link">Selected work</a>
        </div>
      </footer>
    </>
  );
}
