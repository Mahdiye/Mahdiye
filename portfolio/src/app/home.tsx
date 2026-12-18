import { ArrowDown, ArrowUpRight, Layers3, Search, Workflow } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projectHref, projects } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";

const publishingPaths = [
  { slug: "ekb-discovery", title: "Find a journal", audience: "For readers", icon: Search },
  { slug: "ekb-editorial", title: "Run an editorial workflow", audience: "For editorial teams", icon: Workflow },
  { slug: "ekb-super-admin", title: "Manage journals at scale", audience: "For platform administrators", icon: Layers3 },
] as const;

export default function Home() {
  const items = projects.map((project, index) => ({
    slug: project.slug,
    tags: project.tags,
    featured: project.featured,
    preview: <ProjectPreview project={project} priority={index === 0} />,
  }));

  return (
    <>
      <section className="shell" aria-labelledby="home-title">
        <div className="home-intro">
          <div className="home-intro__main">
            <p className="home-kicker">Senior product designer <span>8+ years in practice</span></p>
            <h1 id="home-title">I design tools for&nbsp;complex work.</h1>
            <p className="home-intro__proof">I redesign publishing workflows, co-lead design systems, and prototype AI tools that help people learn.</p>
            <div className="home-intro__actions">
              <a className="action-link" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <nav className="publishing-map" aria-labelledby="publishing-map-title">
            <div className="publishing-map__header">
              <p>Egyptian Knowledge Bank</p>
              <h2 id="publishing-map-title">One publishing platform, three design problems</h2>
            </div>
            <ul>
              {publishingPaths.map(({ slug, title, audience, icon: Icon }) => (
                <li key={slug}>
                  <a href={projectHref(slug)}>
                    <span className="publishing-map__icon"><Icon size={19} aria-hidden="true" /></span>
                    <span><strong>{title}</strong><small>{audience}</small></span>
                    <ArrowUpRight className="publishing-map__arrow" size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a className="publishing-map__all text-link" href={sitePath("/work/ekb/")}>See the full EKB collection</a>
          </nav>
        </div>
      </section>
      <section id="work" className="home-work shell" aria-labelledby="work-title" tabIndex={-1}>
        <SelectedWork items={items} />
      </section>
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title" tabIndex={-1}>
            <p className="home-kicker">About me</p>
            <h2 id="about-title">I start with how people work today.</h2>
            <p>At Notion Wave, I led design for EKB’s admin workspace, journal discovery and journal homepages, and co-led the design system. I worked with management and the development lead to understand existing workflows and review the designs.</p>
            <p>In my AI learning work, I prototyped ways for learners to explore a topic and see what they’d already covered.</p>
          </section>
          <section id="contact" aria-labelledby="contact-title" tabIndex={-1}>
            <p className="home-kicker">Contact</p>
            <h2 id="contact-title">Let’s talk design.</h2>
            <p>I’d be happy to hear about a product design role or a project we could work on together.</p>
            <a className="text-link contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <ul className="contact-links" aria-label="Contact channels">
              <li><a className="text-link" href={portfolio.linkedIn}>LinkedIn</a></li>
              <li><a className="text-link" href={portfolio.telegram}>Telegram</a></li>
              <li><a className="text-link" href={portfolio.whatsApp}>WhatsApp</a></li>
            </ul>
            <h3 className="profile-heading" id="profiles-title">Design and code</h3>
            <ul className="contact-links" aria-labelledby="profiles-title">
              <li><a className="text-link" href={portfolio.dribbble}>Dribbble</a></li>
              <li><a className="text-link" href={portfolio.gitHub}>GitHub</a></li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
