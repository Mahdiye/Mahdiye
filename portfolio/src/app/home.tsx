import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projectHref, projects, superAdmin } from "@/lib/projects";
import { adaptiveLearning } from "@/lib/adaptive-learning";

export default function Home() {
  const items = projects.map((project) => ({
    slug: project.slug,
    tags: project.tags,
    featured: project.featured,
    preview: <ProjectPreview project={project} />,
  }));

  return (
    <>
      <section className="home-intro shell" aria-labelledby="home-title">
        <div>
          <p className="home-kicker">Senior Product Designer</p>
          <h1 id="home-title">I design for the <em>next decision.</em></h1>
        </div>
        <p className="home-intro__summary">
          I’m Mahdieh, a product designer with 8+ years of experience. My work helps journal administrators trace publishing delays and explores how learners can choose what to study next.
        </p>
      </section>
      <nav className="shell reading-paths" aria-label="Start with a design question">
        <a href={projectHref(superAdmin.slug)}><small>01 / Design lead · EKB</small>Where is publication slowing down? <span aria-hidden="true">↗</span></a>
        <a href={projectHref("ekb-editorial")}><small>02 / Design system co-lead · EKB</small>What should change with the editor’s role? <span aria-hidden="true">↗</span></a>
        <a href={projectHref(adaptiveLearning.slug)}><small>03 / AI learning prototype</small>What comes after a learner’s first question? <span aria-hidden="true">↗</span></a>
      </nav>
      <section id="work" className="home-work shell" aria-labelledby="work-title">
        <SelectedWork items={items} />
      </section>
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title">
            <h2 id="about-title">About</h2>
            <p>I’m based in Tehran, Iran. On publishing products, I worked with management and the development lead to understand where work changes hands and what each person needs to see.</p>
            <p>At Notion Wave, I led design for EKB’s admin workspace, journal discovery, and journal homepages, and co-led the design system. I’ve also prototyped AI-powered features that help learners explore topics and keep track of what they’ve covered.</p>
          </section>
          <section id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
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
