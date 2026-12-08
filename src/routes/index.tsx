import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { FeaturedFixtures } from "@/components/site/product-row";
import { ShopByCategory } from "@/components/site/shop-by-category";
import { Testimonials } from "@/components/site/testimonials";
import { Legacy } from "@/components/site/legacy";
import { Partners } from "@/components/site/partners";
import { Milestone } from "@/components/site/milestone";
import { Clients } from "@/components/site/clients";
import { Gallery } from "@/components/site/gallery";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { ShieldCheck, Truck, RotateCcw, Handshake } from "lucide-react";

import { canonicalLink, jsonLd, localBusinessSchema, absoluteUrl } from "@/lib/seo";

const title = "Gupta Refractories, Jhansi — Tiles, Sanitaryware & Refractories";
const description =
  "Authorized distributor since 2001 of AGL Tiles, Hindware, Sona, Asian Paints, JK Cement and Ramco boards — plus industrial refractories, in Jhansi, Uttar Pradesh.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/") },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [canonicalLink("/")],
    scripts: [jsonLd(localBusinessSchema)],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="atelier-home">
      <Nav />
      <Hero />
      <div className="assurance-strip">
        <span><ShieldCheck/>10-Year Ceramic &amp; Cartridge Warranty</span>
        <span><Truck/>Free Insured Freight Shipping</span>
        <span><RotateCcw/>30-Day Returns</span>
        <span><Handshake/>Trade &amp; Contractor Program</span>
      </div>
      <FeaturedFixtures />
      <ShopByCategory />

      {/* 5. National Milestones (Dark Stage) */}
      <Milestone />

      {/* 6. Authorized Dealerships (Warm Sandstone) */}
      <Partners />

      {/* 7. Client Testimonials (Dark Charcoal) */}
      <Testimonials />

      {/* 8. Institutional Clients (Warm Ivory) */}
      <Clients />

      {/* 9. Project Gallery (Cinematic Black) */}
      <Gallery />

      {/* 10. Heritage & About Us (Warm Sandstone) */}
      <Legacy />

      {/* 11. Contact (Dark Ink) */}
      <Contact />

      {/* 12. Footer */}
      <Footer />


    </main>
  );
}
