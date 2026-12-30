import { homeSummaries } from "@/lib/home-summaries";
import { ProjectGallery, hasGallery } from "./project-gallery";
import { ArrowRight } from "lucide-react";
import { ProjectCover } from "@/components/project-media";
import { filterLabels, projectHref, projectLabel, type Project } from "@/lib/projects";

export function ProjectPreview({ project, priority }: { project: Project; priority?: boolean }) {
  const summary = homeSummaries[project.slug];
  return (
    <article className="project-preview" data-featured={hasGallery(project.slug) || project.slug === "cs-design-system" || undefined}>
      <div className="project-preview__frame">
        {hasGallery(project.slug) ? <ProjectGallery slug={project.slug} name={project.name} /> : <ProjectCover project={project} decorative priority={priority} />}
      </div>
      <div className="project-preview__content">
        <div className="project-preview__meta">
          <p className="project-format">{project.format}</p>
          <p className="project-category">{summary?.name ?? project.area}</p>
        </div>
        <h3><a href={projectHref(project.slug)} className="project-preview__link">{summary?.heading ?? projectLabel(project)}</a></h3>
        <p className="project-preview__description">{summary?.description ?? project.finding.text}</p>
        <p className="project-preview__role">{summary?.role ?? project.role}</p>
      </div>
      <div className="project-preview__end">
        <ul className="project-tags" aria-label="Project tags">
          {project.tags.map((tag) => <li key={tag}>{filterLabels.get(tag) ?? tag}</li>)}
        </ul>
        <ArrowRight className="project-preview__arrow" size={20} aria-hidden="true" />
      </div>
    </article>
  );
}
