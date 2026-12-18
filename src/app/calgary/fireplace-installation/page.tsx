import Navbar from "@/components/Layout/Navbar";
import JsonLd from "@/components/UI/JsonLd";
import PageTitle from "@/components/Sections/PageTitle";
import ContactSection from "@/components/Contact/ContactSection";
import ServiceDetailsContent from "@/components/Services/ServiceDetailsContent";
import Footer from "@/components/Layout/Footer";
import ProcessSteps from "@/components/Sections/ProcessSteps";
import ServiceGallery from "@/components/Services/ServiceGallery";
import WhyChooseUs from "@/components/Services/WhyChooseUs";
import FaqSection from "@/components/Sections/FaqSection";
import MaterialsSection from "@/components/Services/MaterialsSection";
import type { ContentSection } from "@/components/Services/ContentSections";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const fireplaceSections: ContentSection[] = [
  {
    heading: "Masonry Fireplace Repair in Calgary",
    blocks: [
      { type: "p", text: "Brick and stone fireplaces wear out in predictable places: the firebox that takes the heat, the hearth that takes the knocks, and the mortar joints in between. We repair the masonry of indoor and outdoor fireplaces so they're safe to use and look right again." },
      { type: "h3", title: "Cracked or crumbling firebox", text: "Firebrick and the mortar between it break down from years of heat. We cut out cracked firebrick and repoint failing joints with heat-resistant refractory mortar. Ordinary mortar can't take the heat." },
      { type: "h3", title: "Loose brick, stone and mortar", text: "Loose stones on a surround, open joints and cracked brick on the face of the fireplace are repointed or reset, with mortar matched to the colour and joint style you already have." },
      { type: "h3", title: "Hearth repair", text: "Cracked hearth stones, loose hearth brick and gaps where the hearth meets the floor are repaired or replaced." },
      { type: "h3", title: "Outdoor fireplace repair", text: "Outdoor fireplaces in Calgary take water and freeze-thaw on top of the heat. We repair crowns, caps, spalled stone and joints, and fix the drainage or flashing problems that caused the damage. Problems higher up the flue are covered under [chimney repair](/calgary/chimney-repair/)." },
      { type: "p", text: "We repair the masonry, not gas appliances. If a gas insert or burner isn't working, a licensed gas fitter or fireplace service company is the right call." },
    ],
  },
  {
    heading: "Fireplace Refacing with Stone or Brick",
    blocks: [
      { type: "p", text: "A dated fireplace surround doesn't have to be torn out. In many cases we can reface the existing fireplace with natural stone, [stone veneer](/calgary/stone-veneer/), brick or tile, and add a new hearth or mantel ledge. It changes the look of the room without rebuilding the fireplace, and it's often done in a few days." },
      { type: "p", text: "Before refacing, we check that the existing surround is solid and that the new finish keeps the required clearances around the firebox opening." },
    ],
  },
  {
    heading: "Gas or Wood-Burning Outdoor Fireplace?",
    blocks: [
      { type: "table", head: ["", "Wood-burning", "Gas"], rows: [
        ["Atmosphere", "Real crackle, smell and glow", "Steady flame, no smoke"],
        ["Convenience", "Firewood to store, ash to clean", "Lights at the push of a button"],
        ["Smoke", "Can bother neighbours on still evenings", "Little to none"],
        ["Installation", "Needs a chimney or flue", "Needs a gas line, a gas permit and a licensed gas fitter"],
        ["Best for", "Larger yards, occasional big fires", "Smaller yards, regular weeknight use"],
      ] },
      { type: "p", text: "We build the masonry for both. On gas fireplaces we work alongside a licensed gas fitter, who runs the line and connects the burner. For an open fire at ground level instead, see our [custom fire pits](/calgary/custom-fire-pits/)." },
    ],
  },
  {
    heading: "Indoor Fireplace Builds and Surrounds",
    blocks: [
      { type: "h3", title: "Masonry wood-burning fireplaces", text: "A full masonry fireplace has a firebox, smoke chamber and chimney built in brick or block. It's the most involved option and needs a building permit; it's usually part of a new build or major renovation." },
      { type: "h3", title: "Surrounds for gas and electric fireplaces", text: "Most new indoor fireplaces are gas or electric units. We build the surround around them in natural stone, [stone veneer](/calgary/stone-veneer/), brick or tile, from a simple frame around the opening to a full floor-to-ceiling feature wall with a hearth and mantel." },
      { type: "h3", title: "Basement fireplaces", text: "A fireplace is a popular part of basement renovations in Calgary. Gas units can often be vented through the rim joist or an existing chimney, and we finish the wall around them to suit the room." },
    ],
  },
  {
    heading: "Outdoor Fireplace Designs",
    blocks: [
      { type: "list", items: [
        "**Covered patio fireplace:** under a roof or pergola, with the chimney carried up through or past the roof so smoke clears it. It makes the patio usable on cool and rainy evenings.",
        "**Freestanding stone fireplace:** a focal point at the end of a patio, with the chimney acting as a wind and privacy screen.",
        "**Fireplace with wood storage:** firewood niches built into the base on either side, finished in the same stone.",
        "**Corner fireplace:** angled into the corner of a patio, which saves space and faces the seating.",
        "**Fireplace with an outdoor kitchen:** cooking and fire in one design, sometimes with a [pizza oven](/calgary/custom-pizza-oven/) built into the same masonry. See [outdoor kitchens](/outdoor-kitchen-contractor/).",
      ] },
      { type: "p", text: "Outdoor fireplaces in Calgary need a solid footing or properly built base, a firebrick firebox and a crown and cap that keep water out. That's what keeps them from cracking after a few winters. Still deciding? Compare an [outdoor fireplace vs a fire pit](/blogs/outdoor-fireplace-vs-fire-pit-calgary/)." },
    ],
  },
];

// Data FAQ khusus untuk halaman Fireplace Installation
const fireplaceFaqs = [
  {
    uuid: "faq-fireplace-1",
    question: "Can an outdoor fireplace work in a smaller backyard?",
    answers: [
      "Yes. Outdoor fireplaces come in compact and larger sizes. We plan the layout, size and position to fit your space and still leave room to gather.",
    ],
  },
  {
    uuid: "faq-fireplace-2",
    question: "What types of outdoor fireplaces do you install?",
    answers: [
      "Wood-burning, gas and electric, in a range of styles. We also build indoor fireplaces into living spaces.",
    ],
  },
  {
    uuid: "faq-fireplace-3",
    question: "Wood-burning or gas outdoor fireplace: which is better?",
    answers: [
      "Wood gives you the crackle, smell and look of a real fire, but you need to manage firewood and ash. Gas lights at the push of a button, burns cleanly and needs less upkeep, but needs a gas line. Many Calgary homeowners choose gas for weeknights and convenience, wood for atmosphere.",
    ],
  },
  {
    uuid: "faq-fireplace-4",
    question: "Do I need a permit for a fireplace in Calgary?",
    answers: [
      "Gas fireplaces need a gas permit and a licensed gas fitter, and a new wood-burning fireplace or chimney may need a building permit. Rules depend on the type and location of the fireplace, so we'll tell you what your project needs before work starts.",
    ],
  },
  {
    uuid: "faq-fireplace-5",
    question: "How much does an outdoor fireplace cost in Calgary?",
    answers: [
      "It depends on the size, the fuel (wood or gas), the finish (natural stone, stone veneer or brick) and features such as built-in seating or wood storage. We quote after we've seen the space and agreed a design.",
    ],
  },
  {
    uuid: "faq-fireplace-6",
    question: "How long does mortar need to cure before a new fireplace can be used?",
    answers: [
      "Typically several days. We'll tell you how long to wait before the first fire.",
    ],
  },
  {
    uuid: "faq-fireplace-7",
    question: "Can a fireplace be finished with natural stone or stone veneer?",
    answers: [
      "Yes. We can finish a fireplace in natural stone, stone veneer, brick or tile, depending on the look you want and how it fits your property. We'll go through the options at the design stage.",
    ],
  },
  {
    uuid: "faq-fireplace-8",
    question: "Should I choose an indoor or outdoor fireplace?",
    answers: [
      "It depends on how you'll use the space. An indoor fireplace works all year as a feature of the room. An outdoor one extends your time on the patio.",
    ],
  },
  {
    uuid: "faq-fireplace-9",
    question: "Do you repair existing brick and stone fireplaces?",
    answers: [
      "Yes. We repair cracked firebrick, failing mortar, loose stone and brick, and damaged hearths on indoor and outdoor fireplaces. Gas appliance problems need a licensed gas fitter or fireplace service company.",
    ],
  },
  {
    uuid: "faq-fireplace-10",
    question: "Can an old fireplace be refaced instead of replaced?",
    answers: [
      "Usually. If the existing surround is solid, it can be refaced with natural stone, stone veneer, brick or tile and given a new hearth or mantel ledge, without rebuilding the fireplace.",
    ],
  },
  {
    uuid: "faq-fireplace-11",
    question: "Can an outdoor fireplace go under a covered patio?",
    answers: [
      "Yes, if it's designed for it. The chimney has to be tall enough to carry smoke clear of the roof, and the fireplace has to keep the required clearances to the roof structure. Gas units must be rated for the space they go in. We plan the fireplace and the roof together.",
    ],
  },
  {
    uuid: "faq-fireplace-12",
    question: "Can you add a fireplace to a basement?",
    answers: [
      "Often, yes. Gas and electric fireplaces are the usual choice in basements, because they don't need a full masonry chimney. Gas units need venting, a gas permit and a licensed gas fitter. We build the stone or brick surround and hearth.",
    ],
  },
];

const fireplaceOptions = [
  {
    icon: "flaticon-houses",
    title: "Indoor Luxury Fireplaces",
    text: "An indoor fireplace can be the feature that anchors a living space. We choose materials and finishes to suit traditional or contemporary interiors. If your existing chimney needs work first, see [chimney repair](/calgary/chimney-repair/).",
  },
  {
    icon: "flaticon-fireplace",
    title: "Patio Outdoor Fireplace",
    text: "A patio fireplace extends your outdoor season and gives your backyard, deck or garden somewhere to gather. Prefer an open fire at ground level? See our [custom fire pits](/calgary/custom-fire-pits/).",
  },
];

// Tahapan proses spesifik untuk Fireplace Installation
const fireplaceProcessSteps = [
  {
    image: "/images/services/service/fireplace_installation/2.webp",
    title: "Assess the Outdoor Space",
    text: "We look at the layout, nearby features and what you want from the fireplace.",
  },
  {
    image: "/images/services/service/fireplace_installation/3.webp",
    title: "Plan the Installation",
    text: "We plan a setup that works, is safe and fits the space.",
  },
  {
    image: "/images/services/service/fireplace_installation/4.webp",
    title: "Build the Fireplace",
    text: "We build with durable materials and proper construction.",
  },
  {
    image: "/images/services/service/fireplace_installation/5.webp",
    title: "Complete the Finish",
    text: "We finish the details for a clean look.",
  },
];

// Overview spesifik untuk Fireplace Installation
const fireplaceOverviewItems = [
  {
    image: "/images/services/service/fireplace_installation/6.webp",
    titleNormal: "Indoor Fireplace",
    titleHighlight: "Builds",
  },
  {
    image: "/images/services/service/fireplace_installation/7.webp",
    titleNormal: "Patio Fireplace",
    titleHighlight: "Builds",
  },
];

export const metadata = buildMetadata({
  title: "Fireplace Installation & Repair Calgary – Outdoor & Masonry – DMG",
  description:
    "Outdoor fireplaces built, indoor fireplaces refaced in stone, and masonry fireplace repair in Calgary. Request a quote or call 1-403-619-8727.",
  path: "/calgary/fireplace-installation/",
  image: "/images/services/service/fireplace_installation/1.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/calgary/fireplace-installation/")} />

      <Navbar />

      <PageTitle
        title="Fireplace Installation"
        homeText="Home"
        homeUrl="/"
      />

      <ServiceDetailsContent
        mainImage="/images/services/service/fireplace_installation/1.webp"
        mainImageFocus="85%"
        title="Fireplace Installation & Repair in Calgary: Indoor & Outdoor"
        description="DMG Masonry designs and builds fireplaces for homes and commercial properties in Calgary, indoors and out. A fireplace adds warmth and gives people somewhere to gather."
        paragraphs={[
          "An outdoor fireplace lets you use your [patio](/patio-stone-installation/) or backyard through more of the year. Indoors, a fireplace becomes a feature of the room. We build gas, electric and wood-burning fireplaces, with finishes chosen to suit traditional and contemporary interiors.",
          "Before we build, we plan the layout, ventilation and finishing details so the fireplace suits the space and meets the practical requirements. We work in natural stone, [stone veneer](/calgary/stone-veneer/), brick and tile, whichever fits the style of your property.",
        ]}
        benefits={[
          "Indoor and outdoor fireplaces",
          "Custom design and material options",
          "Gas, electric and wood-burning",
          "Natural stone and stone veneer finishes",
          "Built to last",
        ]}
        extraParagraphs={[]}
        sections={fireplaceSections}
      />

      <MaterialsSection
        subtitle="FIREPLACE OPTIONS"
        title="Indoor & Outdoor Fireplace Options in Calgary"
        description="The right fireplace depends on where and how you want to use it. We build two main kinds."
        items={fireplaceOptions}
      />

      <ProcessSteps
        title="Our Fireplace Design & Installation Process"
        steps={fireplaceProcessSteps}
      />

      <ServiceGallery items={fireplaceOverviewItems} />

      <WhyChooseUs
        image="/images/services/service/fireplace_installation/8.webp"
        title="Outdoor Fireplaces Built for Calgary's Four Seasons"
        description="We build custom outdoor fireplaces in Calgary that add warmth to your outdoor space and are made to be used through the seasons. We match the style to your property."
        listItems={[
          "Made for outdoor use",
          "Warm and inviting",
          "A natural gathering spot",
          "Built to last",
          "Indoor and outdoor options",
          "Natural stone and stone veneer finishes",
        ]}
        buttonText="Plan Your Project"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={fireplaceFaqs}
        title="Outdoor Fireplace Calgary FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/fireplace_installation/9.webp"
          title="Let's Build Your Ideal Outdoor Fireplace"
          subtitle="REQUEST A QUOTE"
          description="Tell us where you'd like the fireplace and how you'd like to use it. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
