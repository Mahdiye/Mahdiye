import { Button } from "@/components/ui/button";
import { projectHref, superAdmin } from "@/lib/projects";

export default function PreviousSuperAdminPath() {
  return (
    <div className="shell py-16">
      <h1 className="section-title">Super Admin has moved</h1>
      <Button asChild className="mt-6">
        <a href={projectHref(superAdmin.slug)}>Read the case study</a>
      </Button>
    </div>
  );
}
