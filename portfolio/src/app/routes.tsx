import type { ReactNode } from "react";
import { ekb, portfolio } from "@/lib/portfolio";
import { projectLabel, projectPath, projects } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";
import EKBOverview from "./ekb-overview";
import Home from "./home";
import PreviousSuperAdminPath from "./previous-super-admin-path";
import ProjectPage from "./project-page";

type Route = {
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
  content: ReactNode;
};

const notFound: Route = {
  path: "/404.html",
  title: "Page not found",
  description: "This portfolio page could not be found.",
  noIndex: true,
  content: (
    <div className="shell py-16">
      <h1 className="section-title">Page not found</h1>
      <a className="text-link mt-6 inline-block" href={sitePath("/")}>Back to the portfolio</a>
    </div>
  ),
};

export const routes: Route[] = [
  { path: "/", title: `${portfolio.name} | Senior Product Designer`, description: portfolio.description, content: <Home /> },
  { path: "/work/ekb/", title: "Egyptian Knowledge Bank", description: ekb.introduction, content: <EKBOverview /> },
  { path: "/work/ekb/super-admin/", title: "Super Admin", description: portfolio.description, noIndex: true, content: <PreviousSuperAdminPath /> },
  ...projects.map((project) => ({
    path: projectPath(project.slug),
    title: projectLabel(project),
    description: project.description,
    noIndex: project.draft || project.format === "Project brief",
    content: <ProjectPage project={project} />,
  })),
  notFound,
];

export const pageTitle = (route: Route) => route.path === "/" ? route.title : `${route.title} | ${portfolio.name}`;

export function findRoute(path: string) {
  return routes.find((route) => route.path === path || route.path === `${path}/`) ?? notFound;
}
