import PageHeaderDark from "@/components/layout/PageHeaderDark";
import IndustriesBrowser from "@/components/sections/industries/IndustriesBrowser";
import CTA from "@/components/sections/case-studies/CTA";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Work by Industry | Webfudge Case Studies",
  description:
    "Browse Webfudge projects by industry: EV and mobility, modular, real estate, fashion and NGO. Each case study links to the full project on Behance.",
  path: "/industries",
  keywords: ["industry case studies", "EV website design", "agency portfolio by industry"],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeaderDark
        titleLine1="Our work,"
        titleLine2="by industry."
        tagline="From EV platforms to NGOs — see how we've built brands, websites and growth for each sector."
        ctaText="Let's talk"
        ctaHref="/contact"
      />
      <IndustriesBrowser />
      <CTA />
    </>
  );
}
