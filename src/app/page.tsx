import CoreFeatures from "@/components/Home/CoreFeatures";
import HeroBanner from "@/components/Home/HeroBanner";
import HomeAbout from "@/components/Home/HomeAbout";
import HomeContactSection from "@/components/Home/HomeContactSection";
import HomeOverview from "@/components/Home/HomeOverview";
import VideoSection from "@/components/Home/VideoSection";
import WhatWeDo from "@/components/Home/WhatWeDo";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import FaqSection, { type FaqItem } from "@/components/Sections/FaqSection";
import ProcessSteps, { type ProcessStep } from "@/components/Sections/ProcessSteps";
import TextMarquee from "@/components/Sections/TextMarquee";
import JsonLd from "@/components/UI/JsonLd";
import ArticleSections from "@/components/Services/ArticleSections";
import type { ContentSection } from "@/components/Services/ContentSections";
import { chimneyRepairAreas } from "@/lib/chimneyRepairAreas";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

import processImg1 from "../../public/images/main-banner/home/10.webp";
import processImg2 from "../../public/images/main-banner/home/11.webp";
import processImg3 from "../../public/images/main-banner/home/12.webp";
import processImg4 from "../../public/images/main-banner/home/13.webp";

export const metadata = buildMetadata({
  title: "Masonry Contractors Calgary – Stone Masons & Bricklayers – DMG",
  description:
    "Calgary masonry contractors, stone masons and bricklayers: brick and stone repair, restoration, fireplaces, fire pits and outdoor kitchens. Request a quote: 1-403-619-8727.",
  path: "/",
});

// Names the share image as this page's main image. The hero is a CSS
// background, which Google does not count as a page image, so without this the
// first <img> it found was the white-on-transparent navbar logo, and Search
// Console showed the homepage with a blank thumbnail.
const pageSchema = webPageSchema({
  path: "/",
  name: "Masonry Contractors Calgary – Stone Masons & Bricklayers – DMG",
  image: siteConfig.ogImage,
});

const processSteps: ProcessStep[] = [
  {
    image: processImg1,
    imageAlt: "Concrete block walls going up inside a building under construction",
    title: "Project Consultation",
    text: "We look at your property and talk through what you need.",
  },
  {
    image: processImg2,
    imageAlt: "Rectangular stacked-stone fire pit on a concrete patio",
    title: "Site & Material Planning ",
    text: "We plan the schedule and order the materials.",
  },
  {
    image: processImg3,
    imageAlt: "Brick garden wall under construction with mortar and tools",
    title: "Professional Installation",
    text: "We do the work and keep you updated as we go.",
  },
  {
    image: processImg4,
    imageAlt: "Stacked-stone outdoor kitchen with a built-in oven and stone emblem",
    title: "Final Quality Review",
    text: "We check the finished work with you and clean up the site.",
  },
];

const townLinks = chimneyRepairAreas
  .map((area) => `[${area.name}](/calgary/chimney-repair/${area.slug}/)`)
  .join(", ");

const homeSections: ContentSection[] = [
  {
    heading: "Every Masonry Service, One Calgary Contractor",
    blocks: [
      { type: "h3", title: "Repair and restoration", text: "[Masonry repair and restoration](/calgary/masonry-repair/), [brick repair](/calgary/brick-repair/) and repointing, [chimney repair](/calgary/chimney-repair/), [foundation crack repair](/calgary/foundation-repair/) and [foundation parging](/calgary/parging/)." },
      { type: "h3", title: "Stone, fireplaces and fire features", text: "[Stone veneer](/calgary/stone-veneer/) for siding and feature walls, [fireplace installation and repair](/calgary/fireplace-installation/), [custom fire pits](/calgary/custom-fire-pits/) and wood-fired [pizza ovens](/calgary/custom-pizza-oven/)." },
      { type: "h3", title: "Outdoor living and hardscape", text: "[Hardscaping](/hardscape-contractor/), [patio stones and pavers](/patio-stone-installation/), [retaining walls](/calgary/retaining-wall-construction/) and [outdoor kitchens](/outdoor-kitchen-contractor/)." },
      { type: "p", text: "Because one crew handles brick, block and stone, a project that crosses trades, such as a retaining wall, patio and fire pit in matching stone, is planned and built as one job." },
    ],
  },
  {
    heading: "Calgary Stone Masons and Bricklayers",
    blocks: [
      { type: "p", text: "DMG Masonry is a team of stone masons and bricklayers working on homes and commercial buildings across Calgary. Much of our work is repair: matching the brick and mortar on older homes, rebuilding chimneys and fixing what water and freeze-thaw have done. The rest is new work, from stone veneer and fireplaces to full backyards." },
      { type: "p", text: "Calgary is hard on masonry. Dozens of freeze-thaw cycles a year, chinooks that swing the temperature in a day, and spring meltwater all find their way into weak joints and poorly drained walls. We build and repair with that in mind: the right mortar for the brick, drainage behind walls and veneer, and crowns and caps that shed water." },
    ],
  },
  {
    heading: "Areas We Serve",
    blocks: [
      { type: "p", text: "We work across Calgary, in the NW, NE, SW and SE, and in nearby communities including Airdrie, Cochrane, Chestermere and Okotoks." },
      { type: "p", text: `For chimney repair, we also travel to ${townLinks}.` },
    ],
  },
];

const faqs: FaqItem[] = [
  {
    uuid: "faq-home-1",
    question: "What does a masonry contractor do?",
    answers: [
      "A masonry contractor builds and repairs structures made of brick, stone and concrete block: walls, chimneys, fireplaces, patios, retaining walls, outdoor kitchens and foundations. DMG Masonry does repairs and restoration as well as custom builds, for homes and commercial properties in Calgary.",
    ],
  },
  {
    uuid: "faq-home-2",
    question: "How do I choose a masonry company in Calgary?",
    answers: [
      "Choose a contractor who visits before quoting, explains what's causing the damage, gives you a clear quote listing what's included, can show photos of similar work, and has reviews from local customers. They should also tell you what can wait. That's how we work on every job.",
    ],
  },
  {
    uuid: "faq-home-3",
    question: "What masonry services do you provide in Calgary?",
    answers: [
      "Brick, stone and block repair and restoration, including [chimney repair](/calgary/chimney-repair/) and [foundation repair](/calgary/foundation-repair/), plus custom builds: fireplaces, [fire pits](/calgary/custom-fire-pits/), pizza ovens, outdoor kitchens, patios and [retaining walls](/calgary/retaining-wall-construction/).",
    ],
  },
  {
    uuid: "faq-home-4",
    question: "Can masonry stand up to Calgary's weather?",
    answers: [
      "Yes, when it's built and maintained properly. Brick and stone resist weather, moisture and fire. The main threat in Calgary is freeze-thaw: Chinooks melt snow during the day, the water soaks into small cracks and freezes again at night, widening them. Sound mortar joints, good crowns and caps, and prompt repairs keep that in check.",
    ],
  },
  {
    uuid: "faq-home-5",
    question: "Do you work outside Calgary?",
    answers: [
      "Yes. Besides Calgary, we do chimney repair in Bragg Creek, Kananaskis, Longview, Sundre, Three Hills, Drumheller and Claresholm, and take on masonry projects elsewhere in Alberta. Tell us your location when you get in touch.",
    ],
  },
  {
    uuid: "faq-home-6",
    question: "How do we get started with a masonry project?",
    answers: [
      "Call 1-403-619-8727 or send the form with a few details and photos. We'll look at the site, talk through your options and give you a clear quote.",
    ],
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={pageSchema} />

      <Navbar variant="home" />
      <HeroBanner />
      <HomeAbout />
      <WhatWeDo />
      <HomeOverview />
      <CoreFeatures />
      <div className="pb-100">
        <ArticleSections sections={homeSections} />
      </div>
      <VideoSection />
      <TextMarquee />
      <ProcessSteps
        title={
          <>
            <span>How Our</span> Calgary Masonry Projects Work
          </>
        }
        steps={processSteps}
      />
      <FaqSection faqs={faqs} title="Masonry Contractors Calgary: FAQs" />

      {/* Instagram wall via Behold: add a Feed ID and render
          <BeholdFeed feedId="..." /> from "@/components/Sections/BeholdFeed". */}

      <HomeContactSection />
      <Footer />
    </>
  );
}
