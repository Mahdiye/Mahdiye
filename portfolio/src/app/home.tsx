import { Signature } from "@/components/signature";
import { Contact, HeroContact } from "@/components/hero-contact";
import { LabConcepts } from "@/components/lab-concepts";
import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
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
            <h1 className="display" id="home-title">I care about how products work, <em>down to the details.</em></h1>
            <p className="home-intro__proof">Where do people get stuck? What does that mean for the business? I work with product managers and engineers to answer both questions and decide what to change first.</p>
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
            <h2 className="section-title" id="about-title">My work in publishing and learning</h2>
            <p>At Notion Wave, I led design for EKB’s admin workspace, journal discovery and journal homepages, and co-led the design system. I worked with management and the development lead to understand existing workflows and review the designs.</p>
            <p>At Lernito, learners in moderated sessions understood our recommendations, but few finished the flow on their own. Interviews with people who stopped helped us rethink onboarding. That distinction matters to me: a promising prototype and a useful product aren’t always the same thing.</p>
            <p>I like working with people who make it easy to ask hard questions.</p>
          </section>
          <Contact />
        </div>
      </div>
    </>
  );
}
