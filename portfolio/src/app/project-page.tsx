import { EkbContext } from "@/components/ekb-context";
import { ProjectLinks } from "@/components/project-links";
import { ProjectEvidence } from "@/components/project-media";
import { SuperAdminDecisions } from "@/components/super-admin";
import { isEkb, superAdmin, type Project } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";

export default function ProjectPage({ project }: { project: Project }) {
  const belongsToEkb = isEkb(project);
  const isSuperAdmin = project.slug === superAdmin.slug;

  return (
    <article className="shell case-study">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href={sitePath("/#work")}>Selected work</a>
        {belongsToEkb && <><span aria-hidden="true">/</span><a href={sitePath("/work/ekb/")}>EKB projects</a></>}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.name}</span>
      </nav>
      <header className="case-header">
        <p className="eyebrow">{belongsToEkb ? "EKB" : project.area} <span aria-hidden="true">/</span> {project.format}</p>
        <h1 className="display">{project.title}</h1>
        {belongsToEkb && <EkbContext />}
        <p className="lead case-header__description">{project.description}</p>
        {project.sections && (
          <nav aria-label="On this page" className="case-navigation">
            {project.sections.map(({ id, label }) => <a key={id} href={`#${id}`} className="text-link">{label}</a>)}
          </nav>
        )}
        {isSuperAdmin && (
          <nav aria-label="On this page" className="case-navigation">
            <a href="#navigation" className="text-link">Navigation</a>
            <a href="#journal-list" className="text-link">Journal management</a>
            <a href="#reporting" className="text-link">Reporting</a>
          </nav>
        )}
      </header>
      <dl className="case-facts">
        <div><dt>My role</dt><dd>{project.role}</dd></div>
        {project.scope && <div><dt>Scope</dt><dd>{project.scope}</dd></div>}
        {project.collaboration && <div><dt>Collaboration</dt><dd>{project.collaboration}</dd></div>}
      </dl>
      {isSuperAdmin && <><SuperAdminDecisions /><ProjectEvidence project={project} /></>}
      {project.focus && (
        <section className="case-focus" aria-labelledby="project-focus">
          <div className="case-focus__text">
            <h2 id="project-focus" className="section-title">{project.focus.heading}</h2>
            <div className="lead space-y-4">
              {project.focus.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {project.links?.map(({ href, label }) => <p key={href}><a className="text-link" href={href}>{label}</a></p>)}
            </div>
          </div>
          <ProjectEvidence project={project} />
        </section>
      )}
      {project.sections?.map(({ id, heading, paragraphs }) => (
        <section key={id} id={id} className="case-focus case-focus__text" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`} className="section-title">{heading}</h2>
          <div className="lead space-y-4">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
      ))}
      <section className="case-related" aria-label={belongsToEkb ? "Related EKB projects" : "More selected work"}>
        {belongsToEkb ? (
          <>
            <h2 className="section-title">Related EKB projects</h2>
            <ProjectLinks exclude={project.slug} />
            <a href={sitePath("/?filter=ekb#work")} className="text-link case-related__all">All EKB projects on the homepage</a>
          </>
        ) : (
          <a href={sitePath("/#work")} className="text-link">Back to selected work</a>
        )}
      </section>
    </article>
  );
}
