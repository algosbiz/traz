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
import Link from "next/link";
import type { ContentSection } from "@/components/Services/ContentSections";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Restoration and stone repair sections, after the intro copy.
const masonryRestorationSections: ContentSection[] = [
  {
    heading: "Masonry Restoration in Calgary",
    blocks: [
      { type: "p", text: "Repair fixes a damaged area. Restoration brings a whole wall, facade or structure back to sound condition, usually on an older building where the mortar, brick and details have worn over decades. It's a bigger job, and it's done in a set order so each step protects the next." },
      {
        type: "list",
        items: [
          "**Assess the whole wall:** map the cracks, failed joints, spalled units and water sources before any work starts.",
          "**Fix the water first:** gutters, downspouts, flashing, sills and grading that send water into the masonry.",
          "**Repoint:** rake out failed joints and repoint with mortar suited to the original brick or stone.",
          "**Replace damaged units:** cut out spalled or cracked brick and stone and set matching pieces.",
          "**Rebuild where needed:** take down and rebuild loose or bulging sections, parapets and chimney tops.",
          "**Clean gently:** remove staining and efflorescence with methods that don't damage the brick face.",
        ],
      },
      { type: "p", text: "Most restoration work in Calgary is on character homes in the older inner-city communities and on older commercial buildings. For homes built with soft brick and lime mortar, we match the mortar to the brick so the repair doesn't crack the original masonry. The [brick repair](/calgary/brick-repair/) page explains why that matters." },
    ],
  },
  {
    heading: "Stone Masonry Repair",
    blocks: [
      { type: "p", text: "Stone walls, foundations, steps and veneer fail differently from brick. Natural stone rarely wears out itself; the problems are usually open or eroded joints, stones that have loosened or shifted, and veneer that has lost its bond to the wall behind it." },
      { type: "h3", title: "Natural stone walls and foundations", text: "We repoint stone joints with mortar that suits the stone, reset loose stones and rebuild sections that have moved. Fieldstone and rubble foundations on older homes need a softer mortar than modern block." },
      { type: "h3", title: "Stone veneer repair", text: "Cracked, loose or falling [stone veneer](/calgary/stone-veneer/) usually points to water behind it or a missing weather barrier. We find out why before we reset or replace the stone, so it doesn't come loose again." },
      { type: "h3", title: "Stone steps and landscape walls", text: "Loose treads, heaved steps and leaning garden walls are often a drainage or base problem. Taller walls that hold back soil are covered under [retaining wall repair and construction](/calgary/retaining-wall-construction/)." },
    ],
  },
  {
    heading: "Calgary Stone Masons and Bricklayers",
    blocks: [
      { type: "p", text: "Our crew are experienced stone masons and bricklayers, so the same people who repair your masonry can also build with it. That matters on repair work: matching an old brick pattern, rebuilding a stone wall so it looks like it was always there, or deciding when a section is better rebuilt than patched." },
      { type: "p", text: "Besides repair, we build [stone veneer](/calgary/stone-veneer/), [fireplaces](/calgary/fireplace-installation/), [fire pits](/calgary/custom-fire-pits/), [retaining walls](/calgary/retaining-wall-construction/) and [outdoor kitchens](/outdoor-kitchen-contractor/) for homes and businesses across Calgary." },
    ],
  },
  {
    heading: "Repairing Older Calgary Brick and Mortar",
    blocks: [
      { type: "p", text: "Calgary's older neighbourhoods have brick and sandstone homes and commercial buildings built with softer brick and lime-based mortar. They need a different approach from modern masonry." },
      { type: "list", items: [
        "**Mortar softer than the brick.** Modern cement mortar is harder than old brick, so the brick cracks and spalls instead of the joint. We match the mortar's strength as well as its colour.",
        "**Matching brick.** Older brick sizes and colours are no longer made. We source reclaimed or closely matched brick for replacements.",
        "**Careful joint removal.** Old joints are raked out by hand or with care, so the edges of soft brick aren't chipped.",
      ] },
      { type: "p", text: "Our guide to [maintaining a 100-year-old chimney in Calgary](/blogs/maintaining-a-100-year-old-chimney-in-calgary/) covers the same issues on older chimneys." },
    ],
  },
  {
    heading: "Efflorescence: White Stains on Brick and Stone",
    blocks: [
      { type: "p", text: "Efflorescence is the white, powdery deposit that appears on brick, stone and concrete. It's salt carried to the surface by water moving through the masonry, left behind when the water dries. It isn't mould and it doesn't damage the masonry by itself." },
      { type: "p", text: "It's a sign of water, though. Light efflorescence on new masonry often fades in the first year. Efflorescence that keeps coming back points to water getting in: a failed crown, open joints, poor drainage or a downspout soaking the wall. We find and fix the water source, then clean the masonry. Brushing it off dry first is best; washing it with lots of water can drive more salt to the surface." },
    ],
  },
  {
    heading: "What Affects the Cost of Masonry Repair in Calgary",
    blocks: [
      { type: "list", items: [
        "**How much needs repointing or replacing.** Most repairs are priced by the area or number of bricks involved.",
        "**Height and access.** Second-storey walls, chimneys and tight side yards need scaffolding or lifts.",
        "**Matching.** Sourcing reclaimed brick or mixing a custom mortar to match takes more time than standard materials.",
        "**The cause.** If water, a failing lintel or foundation movement is behind the damage, fixing that is part of the job.",
      ] },
      { type: "p", text: "We quote after an inspection, and we'll tell you which repairs are urgent and which can wait." },
    ],
  },
  {
    heading: "Commercial Masonry Repair",
    blocks: [
      { type: "p", text: "We repair brick, block and stone on commercial buildings, multi-family properties and storefronts in Calgary: repointing, brick replacement, lintel repairs and stone or veneer repairs at entries. We plan the work around tenants and business hours, and keep access and safety in place while we work." },
    ],
  },
];

// Data FAQ khusus untuk halaman Masonry Repair
const masonryRepairFaqs = [
  {
    uuid: "faq-repair-1",
    question: "What types of masonry problems do you repair?",
    answers: [
      "Cracked or failing mortar, loose or shifted bricks, flaking brick faces, damaged stone and structural cracks. If it's brick, stone or mortar and it's damaged, ask us.",
    ],
  },
  {
    uuid: "faq-repair-2",
    question: "When should masonry be repaired instead of just monitored?",
    answers: [
      "As soon as you see movement, a crack that's getting wider, or mortar that's crumbling. Once water is getting in, each Calgary winter makes it worse. Some small cracks in a stable wall can be watched, and when we visit we'll tell you which kind you have.",
    ],
  },
  {
    uuid: "faq-repair-3",
    question: "Should crumbling mortar be repointed, or do the bricks need replacing?",
    answers: [
      "Usually the mortar is the problem, not the bricks. Mortar is meant to wear first, and repointing (raking out the failed joints and packing in fresh, matched mortar) repairs the wall while keeping the original brick. Bricks only need replacing when their faces have spalled, they're cracked through, or the wall has moved.",
    ],
  },
  {
    uuid: "faq-repair-4",
    question: "How much does masonry repair cost in Calgary?",
    answers: [
      "It depends on the type of damage, how much of the wall is affected, the height and access, and whether we're matching older brick or stone. A few bricks or a small area of joints is a small job; repointing a whole wall or rebuilding a section is larger. We quote after seeing the wall and tell you what's urgent and what can wait.",
    ],
  },
  {
    uuid: "faq-repair-5",
    question: "Will repaired areas match the existing brickwork?",
    answers: [
      "We match the brick or stone, the mortar colour and the joint finish as closely as we can. On some older brick an exact match isn't always possible, but a good repair should be hard to spot.",
    ],
  },
  {
    uuid: "faq-repair-6",
    question: "How do I choose a reliable masonry restoration company?",
    answers: [
      "Look for one that inspects before quoting, explains the cause of the damage, gives a clear quote listing what's included, shows photos of similar repairs and has reviews from local customers. Be wary of anyone who wants to patch over cracks without finding out why they opened.",
    ],
  },
  {
    uuid: "faq-repair-7",
    question: "What's the difference between masonry repair and masonry restoration?",
    answers: [
      "Repair fixes a specific problem, such as a few spalled bricks, a cracked section or worn joints in one area. Restoration brings a whole wall or building back to sound condition: fixing the water sources, repointing, replacing damaged units, rebuilding loose sections and cleaning, in that order. Older homes and commercial buildings often need restoration rather than a series of patches.",
    ],
  },
  {
    uuid: "faq-repair-8",
    question: "Can old stone foundations be repaired?",
    answers: [
      "Yes. Most stone and rubble foundations can be repointed and have loose stones reset, as long as the foundation hasn't moved significantly. They need a softer mortar than modern block, and the outside is often protected with [parging](/calgary/parging/). Cracks that keep growing or walls that bow inward need a [foundation assessment](/calgary/foundation-repair/) first.",
    ],
  },
];

// Tahapan proses spesifik untuk Masonry Repair
const masonryProcessSteps = [
  {
    image: "/images/services/service/masonry_repair/2.webp",
    title: "Inspect The Damage",
    text: "We check the cracks, joints and surface to see what's wrong and why.",
  },
  {
    image: "/images/services/service/masonry_repair/3.webp",
    title: "Plan The Repair",
    text: "We decide how much needs replacing or repointing and talk you through the options.",
  },
  {
    image: "/images/services/service/masonry_repair/4.webp",
    title: "Restore The Masonry",
    text: "Damaged brick, stone and mortar are cut out and replaced with matching materials.",
  },
  {
    image: "/images/services/service/masonry_repair/5.webp",
    title: "Ensure Lasting Performance",
    text: "We check the finished repair for strength, finish and how well it matches the original wall.",
  },
];

// Overview spesifik untuk Masonry Repair
const masonryOverviewItems = [
  {
    image: "/images/services/service/masonry_repair/6.webp",
    titleNormal: "Brick & Mortar",
    titleHighlight: "Restoration",
  },
  {
    image: "/images/services/service/masonry_repair/7.webp",
    titleNormal: "Stone Masonry",
    titleHighlight: "Refurbishing",
  }
];

// Jenis kerusakan masonry - section tanya-jawab baru (AEO)
const masonryDamageTypes = [
  {
    title: "What is spalling brick?",
    text: "Spalling is when the face of a brick flakes, chips or pops off, leaving a rough, crumbling surface. It happens when water soaks into the brick, freezes and expands. Calgary sees a high number of freeze-thaw cycles each winter, which is why spalling shows up here more than in milder climates. Spalled brick cannot be patched. The affected units are cut out and replaced.",
  },
  {
    title: "What does cracked or crumbling mortar mean?",
    text: "Mortar is designed to be softer than the brick around it so that it wears first and the brick survives. When joints turn powdery, hollow or start falling out, water can get behind the wall. The fix is repointing: raking out the failed mortar to a consistent depth and packing in fresh mortar matched to the original.",
  },
  {
    title: "Why is my brick wall bulging or leaning?",
    text: "Bulging usually means the masonry has lost its connection to the structure behind it, or moisture has built up inside the wall. This is the most serious of the common signs. A bulging wall should be inspected rather than watched, because the failure is already structural.",
  },
  {
    title: "What is efflorescence on brick?",
    text: "Efflorescence is the white, powdery deposit that appears on brick and mortar. It is mineral salt left behind as water travels through the masonry and evaporates at the surface. The staining itself is cosmetic and washes off, but it is a signal that water is getting into the wall somewhere.",
  },
  {
    title: "What do stair-step cracks mean?",
    text: "Stair-step cracks follow the mortar joints diagonally in a stepped pattern. They usually point to movement or settlement below the wall rather than a fault in the brick itself, which is why the repair often [starts at the foundation](/calgary/foundation-repair/) rather than the face of the masonry.",
  },
];

export const metadata = buildMetadata({
  title: "Masonry Repair & Restoration Calgary – Mortar & Stone – DMG",
  description:
    "Masonry repair and restoration in Calgary: crumbling mortar, damaged stone, older brick buildings and commercial masonry. Request a quote or call 1-403-619-8727.",
  path: "/calgary/masonry-repair/",
  image: "/images/services/service/masonry_repair/1.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/calgary/masonry-repair/")} />

      <Navbar />

      <PageTitle title="Masonry Repair" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent
        mainImage="/images/services/service/masonry_repair/1.webp"
        mainImageFocus="40%"
        title="Masonry Repair & Restoration in Calgary: Mortar, Stone & Older Buildings"
        description="DMG Masonry handles masonry repair and restoration on homes and commercial buildings across Calgary and Alberta: worn mortar, damaged stone, older brick buildings and walls that look like they're moving. We'll come out, find the cause and fix it properly. For a few cracked or spalled bricks, see [brick repair](/calgary/brick-repair/). Request a quote, or call 1-403-619-8727."
        paragraphsHeading="What Causes Masonry to Crack and Crumble?"
        paragraphs={[
          "Most masonry damage comes down to water. It gets into the brick and mortar, freezes overnight and expands, then thaws and does it all again. Calgary goes through that cycle many times every winter, so a small crack or a worn joint turns into a bigger problem faster than it would in a milder climate.",
          "Water isn't the only cause. Settlement under the wall, moisture trapped inside it and years of weather all play a part. That's why we look for the cause before we repair the damage. Patching a crack without fixing what opened it usually means doing the job twice."
        ]}
        benefits={[
          "Fixes the cause",
          "Matches your brick",
          "Keeps water out",
          "Restores strength",
        ]}
        extraParagraphsHeading="What a Calgary Masonry Repair Project Involves"
        extraParagraphs={[
          "We start by looking at the wall. We check the bricks, the mortar joints and any cracks, and work out what's causing them. Then we tell you what needs fixing now and what can wait.",
          "The work depends on the damage. It might be a few bricks cut out and replaced, a section of mortar raked out and repointed, or a full restoration of a wall. We work on both brick and stone. For chimneys, see our [chimney repair service](/calgary/chimney-repair/).",
          "We match the new brick, the mortar colour and the joint finish to what's already there, so the repair blends in instead of standing out. We do this for homes and commercial buildings across Calgary and Alberta."
        ]}
        sections={masonryRestorationSections}
      />

      <ProcessSteps
        title="Our Masonry Repair Process"
        steps={masonryProcessSteps}
      />

      <ServiceGallery
        items={masonryOverviewItems}
      />

      <MaterialsSection
        subtitle="DAMAGE TYPES"
        title="Common Brick & Mortar Damage We Repair"
        items={masonryDamageTypes}
        after={
          <>
            Need a closer look at a specific wall? See our{" "}
            <Link href="/calgary/brick-repair/" className="text-link">
              brick repair service in Calgary
            </Link>.
          </>
        }
      />

      <WhyChooseUs
        image="/images/services/service/masonry_repair/8.webp"
        title="Signs You Need Masonry Repair Near You"
        description="Small masonry problems get bigger when they're left alone. Water gets in through a cracked joint, freezes, and opens it further. These are the signs worth acting on:"
        listItems={[
          "Mortar joints that are cracked, powdery or falling out",
          "Bricks that bulge, lean or have shifted",
          "Cracks that are getting wider or step diagonally along the joints",
          "Brick faces flaking or popping off after winter",
          "Damp patches or white powder on the wall"
        ]}
        note="Not sure how serious it is? Send us a message and we'll take a look."
        buttonText="Contact Our Team"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={masonryRepairFaqs}
        title="Masonry Repair Calgary: FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/masonry_repair/9.webp"
          title="Request a Masonry Repair Quote in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Tell us what you're seeing and we'll come out for a look. Fill in the form, email will@dmgmasonry.ca or call 1-403-619-8727."
        />
      </div>

      <Footer />
    </>
  );
}
