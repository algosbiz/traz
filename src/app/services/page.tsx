import ContactSection from "@/components/Contact/ContactSection";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import PageTitle from "@/components/Sections/PageTitle";
import ServicesGrid from "@/components/Services/ServicesGrid";
import ArticleSections from "@/components/Services/ArticleSections";
import type { ContentSection } from "@/components/Services/ContentSections";
import JsonLd from "@/components/UI/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// A short guide under the grid that sends each kind of job to its own page.
const servicesGuide: ContentSection[] = [
  {
    heading: "Which Masonry Service Do You Need?",
    blocks: [
      { type: "p", text: "Most calls we get start with a problem, not a service name. Here's where each kind of job fits:" },
      { type: "h3", title: "Repairing damaged brick, stone or mortar", text: "For cracked or spalled brick and worn mortar joints, start with [brick repair](/calgary/brick-repair/). For stone, block, larger walls or restoring an older building's masonry, see [masonry repair and restoration](/calgary/masonry-repair/)." },
      { type: "h3", title: "A leaking or crumbling chimney", text: "Cracked crowns, missing caps, open joints and loose top courses are all covered by [chimney repair in Calgary](/calgary/chimney-repair/). We also repair chimneys in the towns around the city." },
      { type: "h3", title: "Cracks in the foundation or a leaning wall", text: "Foundation cracks, failing parging and moisture in the basement walls go to [foundation repair](/calgary/foundation-repair/). A leaning or bulging wall in the yard is a [retaining wall](/calgary/retaining-wall-construction/) job." },
      { type: "h3", title: "New stonework on the house", text: "Natural and manufactured [stone veneer](/calgary/stone-veneer/) for exterior walls, accents and [stone fireplaces](/calgary/fireplace-installation/)." },
      { type: "h3", title: "Building an outdoor living space", text: "Patios, walls and steps fall under [hardscape construction](/hardscape-contractor/). For cooking and gathering outside, see [outdoor kitchens](/outdoor-kitchen-contractor/), [custom pizza ovens](/calgary/custom-pizza-oven/) and [fire pits](/calgary/custom-fire-pits/)." },
      { type: "p", text: "Not sure which one fits? Send us a few photos and a short description, and we'll tell you what the job involves." },
    ],
  },
];

export const metadata = buildMetadata({
  title: "Masonry Services Calgary – Every Service We Offer – DMG",
  description:
    "All DMG Masonry services in Calgary: masonry and chimney repair, stone veneer, patios, fireplaces, fire pits and outdoor kitchens. Request a quote.",
  path: "/services/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/services/", name: "Masonry Services in Calgary", type: "CollectionPage" })} />

      <Navbar />
      <PageTitle title="Masonry Services in Calgary" homeText="Home" homeUrl="/" titleAsHeading />
      <ServicesGrid description="DMG Masonry offers masonry repair, new masonry builds and outdoor living projects for homes and commercial properties in Calgary and across Alberta. Choose a service below, or call 1-403-619-8727." />

      <ArticleSections sections={servicesGuide} />

      {/* The partner logo strip is left out until there are real partners to show:
          the template's placeholder brands would otherwise be indexed as our own.
          Component kept at src/components/Sections/Partners.tsx. */}

      <div className="pb-100">
        <ContactSection
          title="Request a Quote for Your Masonry Project in Calgary"
          description="Tell us what you need. Call 1-403-619-8727 or send us a message."
        />
      </div>

      <Footer />
    </>
  );
}
