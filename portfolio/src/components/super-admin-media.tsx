import { useEffect, useRef, type ReactNode } from "react";
import { publicAsset } from "@/lib/projects";

// Only coordinate recordings in this case study. Native controls remain
// available even if scripting, autoplay, or viewport observation is unavailable.
export function CaseRecordings({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const videos = Array.from(root.current!.querySelectorAll("video"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new Set<HTMLVideoElement>();
    const pauseAll = () => videos.forEach(video => video.pause());
    const select = (event: Event) => {
      const current = event.currentTarget as HTMLVideoElement;
      seen.add(current);
      videos.forEach(video => { if (video !== current) video.pause(); });
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio === 0) (entry.target as HTMLVideoElement).pause();
      }
      if (document.hidden || motion.matches || videos.some(video => !video.paused)) return;
      const candidate = entries.find(entry => {
        const video = entry.target as HTMLVideoElement;
        return entry.intersectionRatio >= 0.6 && video.hasAttribute("data-preview") && !seen.has(video);
      })?.target as HTMLVideoElement | undefined;
      if (candidate) {
        seen.add(candidate);
        void candidate.play().catch(() => { /* Manual playback remains available. */ });
      }
    }, { threshold: [0, 0.01, 0.6] });
    const visibility = () => { if (document.hidden) pauseAll(); };
    const preference = () => { if (motion.matches) pauseAll(); };
    for (const video of videos) {
      video.addEventListener("play", select);
      observer?.observe(video);
    }
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", preference);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", preference);
      videos.forEach(video => video.removeEventListener("play", select));
      pauseAll();
    };
  }, []);
  return <div ref={root}>{children}</div>;
}

const recordings = {
  "journal-list-quick-view": { label: "Journal List and Quick View", width: 1600, height: 1000 },
  "journal-navigation": { label: "Navigation comparison", width: 1920, height: 1080 },
  "journal-details": { label: "Journal Details", width: 1920, height: 1080 },
};

export function CaseStudyVideo({ name, caption, transcript }: {
  name: keyof typeof recordings;
  caption: string;
  transcript: string;
}) {
  const { label, width, height } = recordings[name];
  const src = publicAsset(`/work-media/ekb-super-admin/${name}`);
  const figure = (
    <figure>
      <video className="block h-auto w-full rounded-md" style={{ aspectRatio: `${width}/${height}` }}
        width={width} height={height} aria-label={label} aria-describedby={`${name}-caption`}
        controls playsInline muted preload="none" data-preview={name !== "journal-details" || undefined}
        poster={`${src}.webp`}>
        <source src={`${src}.mp4`} type="video/mp4" />
        <a href={`${src}.mp4`}>Download the recording</a>
      </video>
      <figcaption id={`${name}-caption`} className="evidence-caption">{caption}</figcaption>
      <details className="video-transcript">
        <summary className="text-sm font-semibold">Video transcript<span className="sr-only">: {label}</span></summary>
        <p className="text-sm leading-relaxed text-muted-foreground">{transcript}</p>
      </details>
    </figure>
  );
  if (name === "journal-list-quick-view") return figure;
  return (
    <details className="mt-5 max-w-2xl border-t border-border">
      <summary className="cursor-pointer py-3 text-sm font-semibold text-accent">{label} recording · {name === "journal-details" ? "6" : "7"} sec</summary>
      {figure}
    </details>
  );
}
