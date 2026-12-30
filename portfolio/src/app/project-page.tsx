import { ArrowLeft, ArrowRight } from "lucide-react";
import { CaseNavigation } from "@/components/case-navigation";
import { CsButtonExplorer, CsInputExplorer, CsReviewLoop, CsTokenTrace } from "@/components/cs-system-evidence";
import { EkbContext } from "@/components/ekb-context";
import { ProjectLinks } from "@/components/project-links";
import { ImageEvidence, ProjectEvidence } from "@/components/project-media";
import { LastComment, RevisionRequest } from "@/components/revision-request";
import { SuperAdminDecisions, SuperAdminNavigation } from "@/components/super-admin";
import { isEkb, superAdmin, type Project } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";

export default function ProjectPage({ project }: { project: Project }) {
  const belongsToEkb = isEkb(project);
  const isSuperAdmin = project.slug === superAdmin.slug;
  const inHeader = project.introPlacement === "header";
  const preview = project.introImage && (
    <div id="design-preview" className={inHeader ? "case-header__image" : "case-intro-image"}>
      <ImageEvidence image={project.introImage} priority />
    </div>
  );

  return (
    <article className="shell case-study" data-product={project.slug} data-ekb={belongsToEkb || undefined}>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href={sitePath("/#work")}>Selected work</a>
        {belongsToEkb && <><span aria-hidden="true">/</span><a href={sitePath("/work/ekb/")}>EKB projects</a></>}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.name}</span>
      </nav>
      <header className="case-header">
        <p className="case-header__type">{project.format} <span>{project.area}</span></p>
        <h1 className="display">{project.title}</h1>
        <p className="lead case-header__description">{project.description}</p>
        {inHeader && preview}
        <div className="case-finding">
          <p>{project.finding.text}</p>
          <a className="text-link" href={project.finding.href}>{project.finding.label}</a>
        </div>
        <dl className="case-facts">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          {project.scope && <div><dt>Scope</dt><dd>{project.scope}</dd></div>}
          {project.collaboration && <div><dt>Collaboration</dt><dd>{project.collaboration}</dd></div>}
        </dl>
      </header>
      {project.sections && <CaseNavigation sections={project.sections} />}
      {isSuperAdmin && <SuperAdminNavigation />}
      {!inHeader && preview}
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
      {project.sections?.map(({ id, label, heading, paragraphs, images, links, evidenceLayout, illustration, afterIllustration }) => (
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
          {illustration === "cs-input-explorer" && <CsInputExplorer />}
          {illustration === "cs-token-trace" && <CsTokenTrace />}
          {illustration === "cs-button-explorer" && <CsButtonExplorer />}
          {illustration === "cs-review-loop" && <CsReviewLoop />}
          {illustration === "last-comment" && <LastComment />}
          {illustration === "revision-request" && <RevisionRequest />}
          {afterIllustration && <p className="lead mt-6">{afterIllustration}</p>}
        </section>
      ))}
      {belongsToEkb && <EkbContext />}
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
