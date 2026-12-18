import { ArrowRight } from "lucide-react";
import { ekbProjects, projectHref } from "@/lib/projects";

export function ProjectLinks({ exclude }: { exclude?: string }) {
  return (
    <ul className="related-projects">
      {ekbProjects.filter(({ slug }) => slug !== exclude).map(({ slug, name, description, format }) => (
        <li key={slug}>
          <a href={projectHref(slug)}>
            <p className="project-format">{format}</p>
            <h3>{name}</h3>
            <p className="related-projects__description">{description}</p>
            <ArrowRight className="related-projects__arrow" size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
