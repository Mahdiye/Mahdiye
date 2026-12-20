import { ArrowRight } from "lucide-react";
import { ProjectCover } from "@/components/project-media";
import { ekbProjects, projectHref } from "@/lib/projects";

export function ProjectLinks({ exclude }: { exclude?: string }) {
  return (
    <ul className="related-projects">
      {ekbProjects.filter(({ slug }) => slug !== exclude).map((project) => (
        <li key={project.slug}>
          <a href={projectHref(project.slug)} aria-labelledby={`related-${project.slug}`}>
            <ProjectCover project={project} decorative />
            <p className="project-format">{project.format}</p>
            <h3 id={`related-${project.slug}`}>{project.name}</h3>
            <p className="related-projects__description">{project.description}</p>
            <ArrowRight className="related-projects__arrow" size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
