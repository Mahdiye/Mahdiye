import { ArrowLeft, ArrowRight } from "lucide-react";
import { CaseNavigation } from "@/components/case-navigation";
import { CsButtonExplorer, CsReviewLoop, CsTokenTrace } from "@/components/cs-system-evidence";
import { EkbContext } from "@/components/ekb-context";
import { ProjectLinks } from "@/components/project-links";
import { ImageEvidence, ProjectEvidence } from "@/components/project-media";
import { SuperAdminDecisions, SuperAdminNavigation } from "@/components/super-admin";
import { ekb } from "@/lib/portfolio";
import { isEkb, superAdmin, type Project } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";

export default function ProjectPage({ project }: { project: Project }) {
  const belongsToEkb = isEkb(project);
  const isSuperAdmin = project.slug === superAdmin.slug;
  const journalCount = isSuperAdmin && ekb.scale.metrics.find(metric => metric.label === "Journals")?.value;

  return (
    <article className="shell case-study" data-ekb={belongsToEkb || undefined}>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href={sitePath("/#work")}>Selected work</a>
        {belongsToEkb && <><span aria-hidden="true">/</span><a href={sitePath("/work/ekb/")}>EKB projects</a></>}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.name}</span>
      </nav>
      <header className="case-header">
        <p className="case-header__type">{project.format} <span>{project.area}</span></p>
        <h1 className="display">{project.title}</h1>
        {isSuperAdmin && (
          <p className="lead case-header__description">
            I redesigned EKB’s administration workspace to simplify journal management, reorganize complex workflows, and make operational information easier to find and interpret.
          </p>
        )}
        {!isSuperAdmin && <p className="lead case-header__description">{project.description}</p>}
        {journalCount && <p className="ekb-context__source">The <a className="text-link" href={ekb.scale.sourceUrl}>{ekb.scale.sourceLabel}</a> lists <strong>{journalCount} journals</strong> on the platform.</p>}
        <div className="case-finding">
          <p>{project.finding.text}</p>
          <a className="text-link" href={project.finding.href}>{project.finding.label}</a>
        </div>
        <dl className="case-facts">
          <div><dt>My role</dt><dd>{project.role}{project.ownership && <p className="mt-2">{project.ownership}</p>}</dd></div>
          {project.scope && <div><dt>Scope</dt><dd>{project.scope}</dd></div>}
          {project.collaboration && <div><dt>Collaboration</dt><dd>{project.collaboration}</dd></div>}
        </dl>
      </header>
      {project.sections && <CaseNavigation sections={project.sections} />}
      {isSuperAdmin && <SuperAdminNavigation />}
      {project.introImage && (
        <div id="design-preview" className="case-intro-image">
          <ImageEvidence image={project.introImage} priority />
        </div>
      )}
      {isSuperAdmin && <SuperAdminDecisions />}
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
      {project.sections?.map(({ id, label, heading, paragraphs, images, links, evidenceLayout, illustration }) => (
        <section key={id} id={id} className="case-focus case-chapter" data-evidence-layout={evidenceLayout} aria-labelledby={`${id}-title`}>
          <div className="case-focus__text">
            <div>
              <p className="eyebrow case-chapter__label">{label}</p>
              <h2 id={`${id}-title`} className="section-title">{heading}</h2>
            </div>
            <div className="lead space-y-4">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {links?.map(({ href, label }) => <p key={href}><a className="text-link" href={href}>{label}</a></p>)}
            </div>
          </div>
          {images?.length ? (
            <div className="case-chapter__evidence">
              {images.map((image) => <ImageEvidence key={image.file} image={image} />)}
            </div>
          ) : null}
          {illustration === "cs-token-trace" && <CsTokenTrace />}
          {illustration === "cs-button-explorer" && <CsButtonExplorer />}
          {illustration === "cs-review-loop" && <CsReviewLoop />}
        </section>
      ))}
      {belongsToEkb && <EkbContext label={isSuperAdmin ? "Platform context" : undefined} />}
      <section className="case-related" aria-labelledby="case-related-title">
        {belongsToEkb ? (
          <>
            <h2 className="section-title" id="case-related-title">Related EKB projects</h2>
            <ProjectLinks exclude={project.slug} />
            <a href={sitePath("/work/ekb/")} className="action-link case-related__all">Explore the EKB collection <ArrowRight size={16} aria-hidden="true" /></a>
          </>
        ) : (
          <>
            <h2 className="section-title" id="case-related-title">More selected work</h2>
            <a href={sitePath("/#work")} className="action-link case-related__all"><ArrowLeft size={16} aria-hidden="true" /> Back to selected work</a>
          </>
        )}
      </section>
    </article>
  );
}
