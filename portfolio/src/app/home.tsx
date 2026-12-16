import { ProjectPreview } from "@/components/project-preview";
import { SelectedWork } from "@/components/selected-work";
import { portfolio } from "@/lib/portfolio";
import { projects } from "@/lib/projects";
import "./hero-skills.css";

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
          <h1 id="home-title">I care about <em>how things work.</em></h1>
        </div>
        <div className="hero-skills">
          <div className="hero-skills__field" aria-hidden="true">
            {["End-to-End Product Design", "Product Strategy & Discovery", "Enterprise UX", "Design Systems", "AI Product Design"].map(skill => <span key={skill}>{skill}</span>)}
          </div>
          <p className="home-intro__summary">
          With 8+ years of experience in digital products, I dig into complex workflows, figure out what needs to change, and work with teams to design better, more consistent experiences.
          </p>
        </div>
      </section>
      <section id="work" className="home-work shell" aria-labelledby="work-title">
        <SelectedWork items={items} />
      </section>
      <div className="home-details">
        <div className="shell home-details__inner">
          <section id="about" aria-labelledby="about-title">
            <h2 id="about-title">About</h2>
            <p>I’m Mahdieh, a senior product designer based in Tehran, Iran. I enjoy digging into how products work, questioning existing decisions, and working with teams to make thoughtful, consistent improvements.</p>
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
