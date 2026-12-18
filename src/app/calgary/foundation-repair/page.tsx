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

// Parging and above-grade sections, after the intro copy.
const foundationSections: ContentSection[] = [
  {
    heading: "Foundation Parging in Calgary",
    blocks: [
      { type: "p", text: "Parging is the thin coat of cement-based mortar on the exposed part of a concrete or block foundation, between the ground and the siding. It protects the foundation surface from water and freeze-thaw, and gives it a finished look. In Calgary it's one of the first things to fail, because it sits right where snow, sprinklers and downspouts keep it wet." },
      { type: "h3", title: "Parging isn't a waterproofing fix", text: "New parging protects and tidies the surface, but it won't stop a crack that's leaking into the basement or a wall that's moving. Those need crack injection, exterior waterproofing or reinforcement first, then parging over the repaired wall." },
      { type: "p", text: "Cracked, hollow or peeling parging on its own? See [foundation parging repair](/calgary/parging/) for how we remove and replace it." },
    ],
  },
  {
    heading: "Foundation Crack Repair: Which Cracks Matter",
    blocks: [
      { type: "p", text: "Most poured concrete foundations crack as they cure. Thin, vertical hairline cracks that stay dry and don't grow are usually shrinkage cracks, and sealing them is mainly about keeping water out. Our guide to [foundation cracks in Calgary](/blogs/foundation-cracks-calgary/) shows which are normal and which need repair." },
      { type: "list", items: [
        "**Horizontal cracks** or a wall bowing inward usually mean soil pressure pushing on the wall.",
        "**Stair-step cracks** in block foundations, or cracks that are wider at one end, point to settlement.",
        "**Cracks that leak**, keep growing or reopen after sealing need the cause found, not just another layer of sealant.",
      ] },
      { type: "p", text: "If you're unsure, mark the ends of the crack with a pencil and the date, and check it again over a few weeks. A crack that has grown, or any of the signs above, is worth an assessment." },
    ],
  },
  {
    heading: "What Affects the Cost of Foundation Repair in Calgary",
    blocks: [
      { type: "list", items: [
        "**The type of repair.** Sealing a shrinkage crack from inside is a small job; excavating to waterproof a wall or reinforcing a wall that has moved is much larger.",
        "**Access.** Finished basements, decks, patios and landscaping against the wall add work on the inside or outside.",
        "**How many cracks, and how long.** Cost scales with the length of crack or wall being repaired.",
        "**What else needs fixing.** Grading, downspouts or a failing [retaining wall](/calgary/retaining-wall-construction/) sending water at the house should be fixed at the same time.",
      ] },
      { type: "p", text: "We quote after an assessment, because two cracks that look the same inside can have very different causes and repairs." },
    ],
  },
  {
    heading: "When Foundation Problems Show Up in the Brick",
    blocks: [
      { type: "p", text: "Foundation movement often shows up first in the masonry above it: stair-step cracks in brick walls, gaps around window frames, or a brick chimney pulling away from the house. Repairing the brick without fixing what's moving underneath usually means the cracks come back. We check the foundation first, then repair the [brickwork](/calgary/brick-repair/) once the cause is dealt with." },
      { type: "p", text: "Water is behind most foundation problems. Downspouts that empty against the wall, settled soil that slopes toward the house and failed [retaining walls](/calgary/retaining-wall-construction/) that send water back toward the building are all worth fixing at the same time as the foundation." },
    ],
  },
];

export const metadata = buildMetadata({
  title: "Foundation Repair Calgary – Crack Repair & Waterproofing – DMG",
  description:
    "Foundation crack repair in Calgary: crack injection, exterior waterproofing and reinforcement. Request an assessment or call 1-403-619-8727.",
  path: "/calgary/foundation-repair/",
  image: "/images/services/service/foundation_repair/1.webp",
});

// Data FAQ khusus untuk halaman Foundation Repair
const foundationFaqs = [
  {
    uuid: "faq-foundation-1",
    question: "What are the common signs of foundation damage?",
    answers: [
      "Cracks in walls or floors, uneven surfaces, sticking doors or windows, and damp near the building. Catching them early helps prevent bigger problems.",
    ],
  },
  {
    uuid: "faq-foundation-2",
    question: "Are foundation cracks normal?",
    answers: [
      "Thin, vertical hairline cracks from concrete shrinkage are common and often only need sealing. Cracks that are wider, horizontal, stair-stepped, leaking water or getting bigger point to movement or pressure, and should be assessed.",
    ],
  },
  {
    uuid: "faq-foundation-3",
    question: "How are foundation cracks repaired?",
    answers: [
      "It depends on the cause. Non-structural cracks are usually sealed from the inside by injecting epoxy or polyurethane. Leaks over a wider area may need the outside of the wall excavated and waterproofed. Deteriorated exterior surfaces are re-parged, and walls that have moved need reinforcement.",
    ],
  },
  {
    uuid: "faq-foundation-4",
    question: "Can foundation problems become worse if repairs are delayed?",
    answers: [
      "Yes. Damage can spread: larger cracks, more movement and more water getting in. Alberta's freeze-thaw cycles can speed that up.",
    ],
  },
  {
    uuid: "faq-foundation-5",
    question: "Do you provide foundation repair for both residential and commercial properties?",
    answers: [
      "Yes. We repair foundations on homes and commercial buildings, and plan the work around the condition and size of the structure.",
    ],
  },
  {
    uuid: "faq-foundation-6",
    question: "How do you determine the appropriate foundation repair solution?",
    answers: [
      "We assess the foundation first: the type, location and severity of the damage. Then we recommend the repair that fits the cause.",
    ],
  },
  {
    uuid: "faq-foundation-7",
    question: "Is it worth fixing a foundation crack?",
    answers: [
      "Usually, yes. Sealing a crack while it's small is far cheaper than dealing with water damage, mould or a crack that has kept growing. A dry, stable hairline crack may only need monitoring, but anything leaking or getting wider is worth repairing.",
    ],
  },
  {
    uuid: "faq-foundation-8",
    question: "What is the best time of year for foundation repair in Calgary?",
    answers: [
      "Crack injection from inside can be done year-round. Exterior excavation, waterproofing and parging are best done from spring to fall, when the ground isn't frozen and temperatures are high enough for materials to cure.",
    ],
  },
  {
    uuid: "faq-foundation-9",
    question: "Does home insurance cover foundation repair?",
    answers: [
      "Often not. Many policies exclude cracking from settlement, shrinkage or gradual wear, but may cover damage from a sudden event. Check your policy or ask your insurer before work starts.",
    ],
  },
];

// Metode perbaikan foundation - section tanya-jawab baru (AEO)
const foundationRepairMethods = [
  {
    title: "Crack injection",
    text: "Non-structural cracks are commonly sealed by injecting epoxy or polyurethane into the full depth of the crack from the inside. It seals the water path and can be done without excavation.",
  },
  {
    title: "Exterior excavation and waterproofing",
    text: "Where water is getting in over a larger area, the affected section is excavated to the footing, the wall cleaned and repaired, and a waterproof membrane and drainage applied before backfilling. It is the more involved option and the more durable one where water is the problem.",
  },
  {
    title: "Parging and surface repair",
    text: "Deteriorated exterior surfaces on the exposed part of a foundation are cleaned back and re-parged. This is cosmetic and protective rather than structural, but it stops further surface loss.",
  },
  {
    title: "Structural reinforcement",
    text: "Where a wall has moved, reinforcement addresses the movement itself rather than the crack. The right method depends on the wall type, the direction of movement and how far it has gone, which is why it follows an assessment rather than preceding it.",
  },
  {
    title: "How do you decide which method to use?",
    text: "By what is causing it. A crack from curing shrinkage, a crack from settlement and a wall bowing under soil pressure look similar from the inside and need entirely different work. The assessment is what determines the repair.",
  },
];

// Tahapan proses spesifik untuk Foundation Repair
const foundationProcessSteps = [
  {
    image: "/images/services/service/foundation_repair/2.webp",
    title: "Inspect the Foundation",
    text: "We check for movement, cracks and the overall condition.",
  },
  {
    image: "/images/services/service/foundation_repair/3.webp",
    title: "Plan the Repair",
    text: "We decide on the right repair for the structure and how serious the damage is.",
  },
  {
    image: "/images/services/service/foundation_repair/4.webp",
    title: "Complete the Repairs",
    text: "We reinforce and repair the affected areas.",
  },
  {
    image: "/images/services/service/foundation_repair/5.webp",
    title: "Ensure Long-Term Stability",
    text: "We check the finished repair for strength and performance.",
  },
];

// Overview spesifik untuk Foundation Repair
const foundationOverviewItems = [
  {
    image: "/images/services/service/foundation_repair/6.webp",
    titleNormal: "Basement Crack",
    titleHighlight: "Injection",
  },
  {
    image: "/images/services/service/foundation_repair/7.webp",
    titleNormal: "Exterior Concrete",
    titleHighlight: "Waterproofing",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/calgary/foundation-repair/")} />

      <Navbar />

      <PageTitle title="Foundation Repair" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent
        mainImage="/images/services/service/foundation_repair/1.webp"
        title="Foundation Repair Calgary: Structural & Masonry Foundation Repairs"
        description="DMG Masonry repairs foundations in Calgary. A foundation problem affects the safety and condition of the whole building, so it's worth dealing with early. We repair cracks, reinforce weak areas and fix the cause."
        paragraphsHeading="Signs of Foundation Damage in Calgary Homes"
        paragraphs={[
          "Cracked foundation walls, uneven floors, sticking doors and visible movement can all point to a foundation problem. They can come from soil settling, moisture or shifting loads over time. We inspect the foundation to find the cause, then recommend a repair that fits.",
          "Fixing foundation damage early helps limit further damage. It also keeps water out and stops ongoing movement from affecting the rest of the property.",
        ]}
        benefits={[
          "Foundation reinforcement",
          "Homes and commercial buildings",
          "Foundation crack repairs",
          "Structural stability",
        ]}
        extraParagraphsHeading="What does foundation repair involve?"
        extraParagraphs={[
          "Before we repair anything, we work out how the structure has been affected and why. We look at settlement patterns, moisture and how the building is behaving, then choose the repair.",
          "A repair should fix the cause, not just cover up the damage. That can mean sealing a crack, [reinforcing weak brick or block](/calgary/masonry-repair/), or waterproofing the outside of the wall.",
          "Not sure what you're looking at? Our guide to the [signs of foundation masonry failure](/blogs/signs-of-foundation-masonry-failure-causes-solutions/) explains the common cracks and what they mean.",
          "We do foundation repair across Calgary and Alberta, for homes and commercial buildings.",
        ]}
        sections={foundationSections}
      />

      <ProcessSteps
        title="How Does Our Foundation Repair Process Work?"
        steps={foundationProcessSteps}
      />

      <ServiceGallery items={foundationOverviewItems} />

      <MaterialsSection
        subtitle="REPAIR METHODS"
        title="Foundation Crack Repair Methods: Injection, Waterproofing & Parging"
        items={foundationRepairMethods}
      />

      <WhyChooseUs
        image="/images/services/service/foundation_repair/8.webp"
        title="Why Choose DMG Masonry For Foundation Repair In Calgary?"
        description="A damaged foundation can affect a building's safety if it isn't repaired properly. We repair foundations in Calgary and look at the cause first, so the repair does its job."
        listItems={[
          "Foundation assessment",
          "Repairs based on the condition of the foundation",
          "Durable structural support",
          "Homes and commercial buildings",
          "Calgary and surrounding Alberta communities",
        ]}
        buttonText="See What We Do"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={foundationFaqs}
        title="Foundation Repair Calgary: FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/foundation_repair/9.webp"
          title="Request a Foundation Repair Assessment in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Tell us what you've noticed and we'll arrange an assessment. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
