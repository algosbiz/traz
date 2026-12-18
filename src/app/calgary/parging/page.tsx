import Navbar from "@/components/Layout/Navbar";
import JsonLd from "@/components/UI/JsonLd";
import PageTitle from "@/components/Sections/PageTitle";
import ContactSection from "@/components/Contact/ContactSection";
import ServiceDetailsContent from "@/components/Services/ServiceDetailsContent";
import Footer from "@/components/Layout/Footer";
import ProcessSteps from "@/components/Sections/ProcessSteps";
import WhyChooseUs from "@/components/Services/WhyChooseUs";
import FaqSection from "@/components/Sections/FaqSection";
import MaterialsSection from "@/components/Services/MaterialsSection";
import type { ContentSection } from "@/components/Services/ContentSections";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const pargingSections: ContentSection[] = [
  {
    heading: "Signs Your Foundation Parging Needs Repair",
    blocks: [
      { type: "list", items: [
        "Cracks running through the parging, especially ones that reopen after patching",
        "Patches that sound hollow when tapped, or have already fallen off",
        "Bare concrete or block showing along the bottom of the house",
        "Parging peeling at the top edge under the siding, or at the bottom near the soil",
        "White, powdery efflorescence or damp staining on the parging",
      ] },
      { type: "p", text: "Most of this is surface damage, but some patterns point to the foundation behind it: a crack in the parging that lines up with a crack inside the basement, parging pushed outward, or a crack that is getting wider. Those need the [foundation repaired](/calgary/foundation-repair/) first, or the new parging will crack in the same place." },
    ],
  },
  {
    heading: "Why Parging Fails on Calgary Foundations",
    blocks: [
      { type: "p", text: "Parging sits right where the house meets the ground, so it stays wet longer than any other part of the wall. Snow piled against the house, downspouts that empty at the foundation, sprinklers and soil that slopes toward the wall keep it damp. Calgary's many freeze-thaw cycles each winter then work that water into small cracks and push the parging away from the wall." },
      { type: "p", text: "The other common cause is a poor bond. Parging applied over dirty, painted or crumbling concrete, or without a bonding agent, often comes loose within a few years. That's why a lasting repair starts by removing everything that isn't firmly attached. Our guide [What Is Parging?](/blogs/parging-repair-calgary/) covers the causes in more detail." },
    ],
  },
  {
    heading: "Parging vs Stucco: Which Repair Do You Need?",
    blocks: [
      { type: "p", text: "Both are cement-based plasters, so they're easy to confuse. **Parging** is one or two thin coats applied directly to the exposed concrete or block foundation. **Stucco** is a multi-coat system over wire lath and a moisture barrier that covers the walls of the house. If the bottom of your house is finished in the same stucco as the walls above, it's a stucco repair. If it's a thin grey or tinted coat on the exposed foundation only, it's parging, and that's the work we do." },
    ],
  },
  {
    heading: "What Affects the Cost of Parging in Calgary",
    blocks: [
      { type: "p", text: "Parging is usually priced by the length of foundation being redone. These are the things that move the price:" },
      { type: "list", items: [
        "**How much has to come off.** Removing hollow, failing parging from a whole wall takes longer than applying the new coat.",
        "**Cracks in the foundation.** Any crack repair behind the parging is extra, and it is done first.",
        "**Access.** Decks, stairs, window wells, gas meters and garden beds against the wall slow the work down.",
        "**Material and finish.** Acrylic, tinted and decorative finishes cost more than a plain cement coat.",
        "**Height above grade.** A sloped lot that exposes a metre or more of foundation has much more surface to cover than a typical strip.",
      ] },
      { type: "p", text: "A few photos of the whole length of the damaged wall are often enough for us to give you a clear idea of the work before we visit." },
    ],
  },
];

const pargingMaterials = [
  {
    title: "Cement parging",
    text: "The traditional mix of Portland cement, lime and sand. It's hard, durable and economical, and suits foundations that aren't moving. It relies on careful surface preparation to stay bonded.",
  },
  {
    title: "Acrylic or polymer-modified parging",
    text: "A cement-based mix with acrylic or polymer added, or an acrylic finish coat. It bonds better to old concrete, flexes slightly instead of cracking, and can be tinted so it doesn't need painting. It's our usual choice for re-parging older Calgary foundations.",
  },
  {
    title: "Decorative parging finishes",
    text: "The same materials with a smooth trowel, swirl or broom texture, or a pattern that looks like stone. A textured finish hides fine hairline cracks better than a perfectly smooth one.",
  },
  {
    title: "Which one is right for your house?",
    text: "It depends on the condition of the wall, how much it moves and the look you want. We'll recommend a material after we've seen the foundation.",
  },
];

const pargingProcessSteps = [
  {
    image: "/images/services/service/foundation_repair/2.webp",
    title: "Remove Failing Parging",
    text: "We chip off loose, hollow and cracked parging back to a sound surface.",
  },
  {
    image: "/images/services/service/foundation_repair/3.webp",
    title: "Repair & Prepare",
    text: "We repair cracks in the wall, clean it and apply a bonding agent.",
  },
  {
    image: "/images/services/service/foundation_repair/4.webp",
    title: "Apply New Parging",
    text: "One or two coats, finished to match the house and tucked under the siding.",
  },
  {
    image: "/images/services/service/foundation_repair/5.webp",
    title: "Cure & Protect",
    text: "The new parging is kept damp and protected while it cures.",
  },
];

const pargingFaqs = [
  {
    uuid: "faq-parging-1",
    question: "What is parging?",
    answers: [
      "Parging is a thin coat of cement-based mortar applied to the exposed part of a concrete or block foundation, between the soil and the siding. It protects the foundation surface from water and freeze-thaw damage and gives the bottom of the house a clean, finished look.",
    ],
  },
  {
    uuid: "faq-parging-2",
    question: "Is parging necessary?",
    answers: [
      "It isn't structural, but it's worth having. Bare concrete and block absorb water, and in Calgary's freeze-thaw cycles the surface slowly flakes and crumbles. Parging protects that surface and is much cheaper to renew than repairing the foundation face underneath.",
    ],
  },
  {
    uuid: "faq-parging-3",
    question: "How long does parging last?",
    answers: [
      "Well-bonded parging on a foundation with good drainage often lasts well over a decade. Parging that fails within a year or two usually had a poor bond to the wall, or has water getting behind it from downspouts, sprinklers or snow.",
    ],
  },
  {
    uuid: "faq-parging-4",
    question: "Does parging waterproof a foundation?",
    answers: [
      "No. Parging protects the surface above grade, but it won't stop a basement leak. Leaks need the crack or wall below grade repaired, usually by crack injection or exterior waterproofing, before the wall is re-parged.",
    ],
  },
  {
    uuid: "faq-parging-5",
    question: "Can you patch parging instead of redoing the whole wall?",
    answers: [
      "Yes, if the rest of the parging is sound and firmly bonded. If large areas sound hollow when tapped, it's better to re-parge the whole wall section so the finish matches and doesn't keep failing around the patches.",
    ],
  },
  {
    uuid: "faq-parging-6",
    question: "Can parging be painted?",
    answers: [
      "Yes, with a breathable masonry paint made for concrete. Ordinary exterior paint seals moisture in and can make parging peel. Tinted acrylic parging avoids the need to paint at all.",
    ],
  },
  {
    uuid: "faq-parging-7",
    question: "When can parging be done in Calgary?",
    answers: [
      "Parging needs temperatures above freezing to cure, so we schedule it from spring to early fall. We'll book your job for a stretch of suitable weather.",
    ],
  },
  {
    uuid: "faq-parging-8",
    question: "Can I parge my foundation myself?",
    answers: [
      "Small sections, yes: bagged parging mix is sold at building supply stores. The steps that make it last are the ones most often skipped: removing every bit of loose parging, cleaning the wall, using a bonding agent and keeping the new coat damp while it cures. Long walls, cracked foundations and decorative finishes are better left to a mason.",
    ],
  },
];

export const metadata = buildMetadata({
  title: "Parging Calgary – Foundation Parging Repair – DMG Masonry",
  description:
    "Foundation parging repair in Calgary: failing parging removed, cracks fixed and new cement or acrylic parging applied. Call 1-403-619-8727.",
  path: "/calgary/parging/",
  image: "/images/services/service/foundation_repair/6.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/calgary/parging/")} />

      <Navbar />

      <PageTitle title="Foundation Parging" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent
        mainImage="/images/services/service/foundation_repair/6.webp"
        title="Parging in Calgary: Foundation Parging Repair"
        description="DMG Masonry repairs and replaces foundation parging on Calgary homes and commercial buildings. We remove what's failing, fix the cause and apply new parging that bonds to the wall and lasts."
        paragraphsHeading="What Is Foundation Parging?"
        paragraphs={[
          "Parging is the thin coat of cement-based mortar on the exposed part of a concrete or block foundation, between the ground and the siding. It protects the foundation surface from water and freeze-thaw, and gives the bottom of the house a finished look.",
          "In Calgary it's one of the first things on a house to wear out, because it sits where snow, sprinklers and downspouts keep it wet. Cracked, hollow or peeling parging lets water reach the foundation surface, and each winter it loosens more.",
        ]}
        benefits={[
          "Parging repair and full re-parging",
          "Cement and acrylic parging",
          "Foundation cracks repaired first",
          "Finish matched to your home",
        ]}
        extraParagraphsHeading="How we repair parging"
        extraParagraphs={[
          "We remove all loose and failing parging back to a sound surface, repair any cracks in the foundation behind it, clean the wall and apply a bonding agent. New parging goes on in one or two coats, finished to match the rest of the house, then it's kept damp and protected while it cures.",
          "Patching over loose parging doesn't last, so we take off everything that isn't firmly attached, even if that means redoing a whole wall section.",
        ]}
        sections={pargingSections}
      />

      <MaterialsSection
        subtitle="PARGING MATERIALS"
        title="Cement, Acrylic & Decorative Parging"
        items={pargingMaterials}
      />

      <ProcessSteps
        title="Our Foundation Parging Process"
        steps={pargingProcessSteps}
      />

      <WhyChooseUs
        image="/images/services/service/foundation_repair/8.webp"
        title="Why Choose DMG Masonry for Parging in Calgary?"
        description="Parging is simple to apply and easy to get wrong. We prepare the wall properly and fix what's behind the parging, so the repair doesn't come off again in a couple of winters."
        listItems={[
          "Failing parging fully removed, not patched over",
          "Foundation cracks repaired before re-parging",
          "Cement, acrylic and decorative finishes",
          "Homes and commercial buildings",
          "Calgary and surrounding Alberta communities",
        ]}
        buttonText="Request a Quote"
        buttonLink="/request-quote"
      />

      <FaqSection faqs={pargingFaqs} title="Parging Calgary: FAQs" />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/foundation_repair/9.webp"
          title="Get a Quote for Parging Repair in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Send us a few photos of the wall or tell us what you've noticed. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
