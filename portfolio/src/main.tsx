import { createRoot, hydrateRoot } from "react-dom/client";
import Layout from "@/app/layout";
import { findRoute, pageTitle } from "@/app/routes";
import { getRoutePath } from "@/lib/site-path";
import "@/app/globals.css";

const root = document.getElementById("root")!;
const route = findRoute(getRoutePath(window.location.pathname));
const app = <Layout>{route.content}</Layout>;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  document.title = pageTitle(route);
  createRoot(root).render(app);
}
