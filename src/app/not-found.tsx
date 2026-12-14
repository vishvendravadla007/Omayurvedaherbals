import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundContent } from "@/components/site/NotFoundContent";

export const metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Root fallback used for URLs outside the customer and admin route groups.
 * It carries the site chrome because those groups' layouts do not apply here.
 */
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
