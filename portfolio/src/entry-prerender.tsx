import { renderToStaticMarkup, renderToString } from "react-dom/server";
import Layout from "@/app/layout";
import { pageTitle, routes } from "@/app/routes";
import { portfolio } from "@/lib/portfolio";
import { sitePath } from "@/lib/site-path";

export function renderPages(origin: string) {
  const socialImage = new URL(sitePath("/work-media/portfolio-social.jpg"), origin).href;
  return routes.map((route) => ({
    path: route.path,
    body: renderToString(<Layout>{route.content}</Layout>),
    head: renderToStaticMarkup(
      <>
        <title>{pageTitle(route)}</title>
        <meta name="description" content={route.description} />
        {route.noIndex && <meta name="robots" content="noindex, follow" />}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={portfolio.name} />
        <meta property="og:title" content={route.title} />
        <meta property="og:description" content={route.description} />
        <meta property="og:image" content={socialImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${portfolio.name} · Senior Product Designer`} />
        <meta name="twitter:card" content="summary_large_image" />
      </>,
    ),
  }));
}
