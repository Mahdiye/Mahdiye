import { Signature } from "@/components/signature";
import { ArrowUpRight } from "lucide-react";
import { HeroContact } from "@/components/hero-contact";
import { LabConcepts } from "@/components/lab-concepts";
import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projects } from "@/lib/projects";

export default function Home() {
  const order = ["ekb-super-admin", "scinito", "ai-powered-adaptive-learning", "cs-design-system", "goki-spaces", "stage", "ekb-discovery", "pnashr", "ekb-editorial", "ekb-journal-homepage"];
  const items = [...projects].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)).map((project, index) => ({
    slug: project.slug,
    tags: project.tags,
    preview: <ProjectPreview project={project} priority={index === 0} />,
  }));

  return (
    <>
      <section className="signature-hero" aria-labelledby="home-title">
        <div className="shell home-intro">
          <div className="home-intro__main">
            <p className="home-kicker">Senior Product Designer</p>
            <h1 id="home-title">I care about how products work, <em>down to the details.</em></h1>
            <p className="home-intro__proof">I start with how people work and what the business needs. With product managers and engineers, I identify where people get stuck, weigh the trade-offs and decide what to change first.</p>
            <HeroContact />
          </div>
          <Signature />
        </div>
      </section>
      <section id="work" className="home-work shell" aria-labelledby="work-title" tabIndex={-1}>
        <SelectedWork items={items} />
      </section>
      <LabConcepts />
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title" tabIndex={-1}>
            <p className="home-kicker">About me</p>
            <h2 id="about-title">My work in publishing and learning</h2>
            <p>At Notion Wave, I led design for EKB’s admin workspace, journal discovery and journal homepages, and co-led the design system. I worked with management and the development lead to understand existing workflows and review the designs.</p>
            <p>At Lernito, learners in moderated sessions understood our recommendations, but few finished the flow on their own. Interviews with people who stopped helped us rethink onboarding. That distinction matters to me: a promising prototype and a useful product aren’t always the same thing.</p>
            <p>I like working with people who make it easy to ask hard questions.</p>
          </section>
          <section id="contact" aria-labelledby="contact-title" tabIndex={-1}>
            <p className="home-kicker">Contact</p>
            <h2 id="contact-title">Have a product team in mind?</h2>
            <p>I’d welcome a conversation about senior product design roles, especially where research, interaction design and shared systems meet.</p>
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
