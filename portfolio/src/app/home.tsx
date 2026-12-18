import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projects } from "@/lib/projects";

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
            <p className="home-kicker">Senior product designer</p>
            <h1 id="home-title">Designing tools for <em>publishers and learners.</em></h1>
            <p className="home-intro__proof">I redesign complex publishing workflows, build design systems, and prototype ways AI can help people learn.</p>
            <div className="home-intro__actions">
              <a className="action-link" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="home-intro__experience">
            <p><strong>8+</strong> years in product design</p>
            <ul aria-label="Areas of focus">
              <li>Enterprise publishing</li>
              <li>AI-powered learning</li>
              <li>Design systems</li>
            </ul>
          </div>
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
