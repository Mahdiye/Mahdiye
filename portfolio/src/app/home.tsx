import { ArrowDown } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projects } from "@/lib/projects";

export default function Home() {
  const leadProject = projects.find(({ featured }) => featured) ?? projects[0];
  const items = projects.map((project, index) => ({
    slug: project.slug,
    tags: project.tags,
    lead: project === leadProject,
    preview: <ProjectPreview project={project} priority={index === 0} />,
  }));

  return (
    <>
      <section className="home-intro shell" aria-labelledby="home-title">
        <div>
          <p className="home-kicker">Senior product designer</p>
          <h1 id="home-title"><span>I design for</span> complex workflows.</h1>
        </div>
        <div className="home-intro__summary">
          <p>I’m Mahdieh. I’ve spent more than 8 years making complex tools easier to use, from journal publishing platforms to AI-powered learning prototypes.</p>
          <a className="action-link" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </section>
      <section id="work" className="home-work shell" aria-labelledby="work-title">
        <SelectedWork items={items} />
      </section>
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title">
            <h2 id="about-title">About</h2>
            <p>I enjoy digging into how products work, questioning existing decisions, and working with teams to make thoughtful, consistent improvements.</p>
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
