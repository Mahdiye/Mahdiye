import { ArrowUpRight } from "lucide-react";
import { HeroContact } from "@/components/hero-contact";
import { LabConcepts } from "@/components/lab-concepts";
import { MobileSortDemo } from "@/components/mobile-sort-demo";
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
      <section className="shell" aria-labelledby="home-title">
        <div className="home-intro">
          <div className="home-intro__main">
            <p className="home-kicker">Senior Product Designer · Berlin, Germany</p>
            <h1 id="home-title">I start with <em>how people work.</em></h1>
            <p className="home-intro__proof">I work with product and engineering teams to understand where people get stuck, decide what’s worth changing, and design workflows that support both user needs and business goals.</p>
            <HeroContact />
          </div>
          <div className="home-intro__experience">
            <p><strong>8+</strong> years in product design</p>
            <ul aria-label="Areas of focus">
              <li>Enterprise workflows</li>
              <li>AI interaction design</li>
              <li>Design systems</li>
            </ul>
          </div>
        </div>
      </section>
      <section id="work" className="home-work shell" aria-labelledby="work-title" tabIndex={-1}>
        <SelectedWork items={items} />
      </section>
      <MobileSortDemo />
      <LabConcepts />
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title" tabIndex={-1}>
            <p className="home-kicker">About me</p>
            <h2 id="about-title">My work in publishing and learning</h2>
            <p>At Notion Wave, I led design for EKB’s admin workspace, journal discovery and journal homepages, and co-led the design system. I worked with management and the development lead to understand existing workflows and review the designs.</p>
            <p>At Lernito, learners in moderated sessions understood our recommendations, but few finished the flow on their own. Interviews with people who stopped helped us rethink onboarding. That distinction matters to me: a promising prototype and a useful product aren’t always the same thing.</p>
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
