import { useEffect, useRef, useState } from "react";
import { sitePath } from "@/lib/site-path";
import { portfolio } from "@/lib/portfolio";

function Breeze() {
  return (
    <svg className="breeze" aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="ink">
          <stop stopColor="#e0b294" stopOpacity=".2" />
          <stop offset=".65" stopColor="#c5653d" />
          <stop offset="1" stopColor="#cf7846" stopOpacity=".1" />
        </linearGradient>
        <linearGradient id="veil" x1="0" y1="1" x2=".65" y2="0">
          <stop stopColor="#fff1d9" stopOpacity=".05" />
          <stop offset=".47" stopColor="#f7be8b" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffe3bb" stopOpacity="0" />
        </linearGradient>
        <path id="stroke" pathLength="1" d="M-46 72 C180 199 335 78 568 109 S830 163 923 100 C1002 47 930 31 932 75 C935 136 1034 50 1127 38 S1344 14 1500 57" />
      </defs>
      <path fill="url(#veil)" d="M-50 72C260 238 407 17 798 128 C1051 205 1182 -4 1512 31 C1173 45 1092 200 790 157 C454 79 181 240 -50 72Z" />
      <use href="#stroke" stroke="url(#ink)" strokeWidth="1.55" />
      <use className="breeze-highlight" href="#stroke" stroke="#c5653d" strokeWidth="2.4" opacity="0" />
    </svg>
  );
}

export function Signature() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState<string[]>([]);
  const frame = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const photo = frame.current;
    if (!open || !photo) return;
    const observer = new ResizeObserver(() => {
      const style = getComputedStyle(photo);
      setDetails([
        photo.offsetWidth + " × " + photo.offsetHeight + " px",
        style.borderRadius,
        style.getPropertyValue("--accent").trim().toUpperCase(),
        style.fontFamily.split(",")[0],
      ]);
    });
    observer.observe(photo);
    return () => observer.disconnect();
  }, [open]);

  return (
    <>
      <div className="signature">
        <button type="button" className="portrait" aria-expanded={open} aria-controls="portrait-styles"
          onClick={() => setOpen(!open)} onBlur={() => setOpen(false)}
          onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
          <img ref={frame} src={sitePath("/work-media/mahdieh.jpeg")} alt={portfolio.name} width="1024" height="1024" />
          <span className="portrait-toggle" aria-hidden="true">{open ? "×" : "+"}</span>
          Hi, I’m Mahdieh <span key={String(open)} className="wave" aria-hidden="true">👋</span>
          <span className="sr-only"> {open ? "Hide" : "Show"} portrait styles</span>
        </button>
        <div id="portrait-styles" hidden={!open}>
          <strong>Portrait / Hero</strong>
          <dl>
            {["Frame", "Radius", "Accent", "Type"].map((label, i) => (
              <div key={label}><dt>{label}</dt><dd>{details[i]}</dd></div>
            ))}
          </dl>
        </div>
        <div className="experience" hidden={open}>
          <p><strong>10+</strong> years in UX and product design</p>
          <ul aria-label="Areas of focus">
            <li>Enterprise publishing</li>
            <li>AI-powered learning</li>
            <li>Design systems</li>
          </ul>
        </div>
      </div>
      <Breeze key={String(open)} />
    </>
  );
}
