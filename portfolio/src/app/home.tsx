import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projects } from "@/lib/projects";

export default function Home() {
  const items = projects.map((project, index) => ({
    slug: project.slug,
    tags: project.tags,
    preview: <ProjectPreview project={project} priority={index === 0} />,
  }));

  return (
    <>
      <section className="home-intro shell" aria-labelledby="home-title">
        <div>
          <h1 id="home-title">I design tools for publishers and learners.</h1>
        </div>
        <div className="home-intro__summary">
          <p className="home-kicker">Senior product designer</p>
          <p className="home-intro__proof">I’ve redesigned how teams discover and manage academic journals, and prototyped AI tools that help learners explore a topic.</p>
          <div className="home-intro__actions">
            <a className="action-link" href="#work">Explore selected work</a>
          </div>
        </div>
      </section>
      <section id="work" className="home-work shell" aria-labelledby="work-title" tabIndex={-1}>
        <SelectedWork items={items} />
      </section>
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title">
            <h2 id="about-title">About</h2>
            <p>I have 8+ years in product design. I start by learning how people work today, then look for where the product can make that work easier.</p>
            <p>At Notion Wave, I led design for EKB’s admin workspace, journal discovery, and journal homepages, and co-led the design system. I’ve also prototyped AI-powered features that help learners explore topics and keep track of what they’ve covered.</p>
          </section>
          <section id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <p>Get in touch about a product design role or a project you’d like to work on together.</p>
            <a className="text-link contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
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
