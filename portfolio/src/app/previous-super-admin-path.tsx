import { projectHref, superAdmin } from "@/lib/projects";

export default function PreviousSuperAdminPath() {
  return (
    <div className="shell case-study" data-ekb>
      <div className="case-header case-message">
        <p className="case-header__type">Egyptian Knowledge Bank</p>
        <h1 className="display">Super Admin has moved</h1>
        <p className="lead case-header__description">The case study is still available at its new address.</p>
        <a className="action-link" href={projectHref(superAdmin.slug)}>Read the Super Admin case study</a>
      </div>
    </div>
  );
}
