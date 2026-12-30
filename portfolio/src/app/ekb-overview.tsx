import { EkbContext } from "@/components/ekb-context";
import { ProjectLinks } from "@/components/project-links";
import { csDesignSystem } from "@/lib/cs-design-system";
import { ekb } from "@/lib/portfolio";
import { projectHref, sitePath } from "@/lib/site-path";

export default function EKBOverview() {
  return (
    <article className="shell case-study ekb-overview" data-ekb>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href={sitePath("/#work")}>Selected work</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">EKB projects</span>
      </nav>
      <header className="case-header">
        <p className="case-header__type">Project collection <span>Egyptian Knowledge Bank</span></p>
        <h1 className="display">From finding journals to running them.</h1>
        <p className="lead case-header__description">Readers come to EKB to find research. Journal teams come to publish it. I led design for the collection, journal homepages and platform administration, and shared responsibility for the editorial tools and design system.</p>
        <p className="case-finding">Start with <a className="text-link" href={projectHref("ekb-super-admin")}>Super Admin</a> for the operational work, or <a className="text-link" href={projectHref("ekb-discovery")}>Journal Discovery</a> for the trade-off between reader needs and platform visibility.</p>
      </header>
      <section className="case-focus" aria-labelledby="ekb-projects">
        <h2 id="ekb-projects" className="section-title">EKB projects</h2>
        <ProjectLinks />
      </section>
      <section className="case-focus case-focus__text" aria-labelledby="ekb-role">
        <h2 id="ekb-role" className="section-title">My role across EKB</h2>
        <div className="lead space-y-4">
          <p>I led design for Super Admin, the journal discovery platform and the individual journal homepage. I also designed the <a className="text-link" href={projectHref("ekb-editorial")}>Editor-in-Chief dashboard</a> and parts of the Journal Admin, Technical Editor and Page Designer workflows.</p>
          <p>I worked with management and the development lead on requirements, workflow analysis and design reviews. A second designer joined as the editorial work grew, and we co-led the design system.</p>
          <p><a className="text-link" href={projectHref(csDesignSystem.slug)}>Explore the design system used in EKB and CS</a></p>
        </div>
      </section>
      <EkbContext />
      <section className="case-focus case-focus__text" aria-labelledby="publishing-context">
        <h2 id="publishing-context" className="section-title">Publishing context</h2>
        <p className="lead">EKB also supports open-access publishing through wider academic partnerships, including a <a href={ekb.contextUrl} className="text-link">separate family of journals with SpringerOpen</a>.</p>
      </section>
    </article>
  );
}
