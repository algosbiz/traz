import Navbar from "@/components/Layout/Navbar";
import JsonLd from "@/components/UI/JsonLd";
import PageTitle from "@/components/Sections/PageTitle";
import ContactSection from "@/components/Contact/ContactSection";
import ServiceDetailsContent from "@/components/Services/ServiceDetailsContent";
import Footer from "@/components/Layout/Footer";
import ProcessSteps from "@/components/Sections/ProcessSteps";
import WhyChooseUs from "@/components/Services/WhyChooseUs";
import FaqSection from "@/components/Sections/FaqSection";
import type { ContentSection } from "@/components/Services/ContentSections";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Extra sections of the article, after the intro copy.
const brickRepairSections: ContentSection[] = [
  {
    heading: "Brick Repairs We Do in Calgary",
    blocks: [
      { type: "h3", title: "Spalled brick replacement", text: "Spalling is when the face of a brick flakes, pops off or crumbles, usually because water got into it and froze. A spalled brick can't be patched or painted over: it keeps soaking up water and breaking down. We cut each damaged brick out, set a matching brick in its place and point the joints around it." },
      { type: "h3", title: "Repointing worn mortar joints", text: "Mortar is meant to wear out before the brick does. When joints turn sandy, crack or recess, we rake them out to an even depth and pack in fresh mortar matched to the colour, strength and joint profile of the wall. Repointing is the most common brick repair, and it's usually what stops a wall from getting worse." },
      { type: "h3", title: "Cracked brick and stair-step cracks", text: "A single cracked brick is often just weather damage. A crack that runs up the wall in a stair-step pattern along the mortar joints usually means movement below: settlement, a failing lintel or water undermining the footing. We find out which before we repair it, and if the cause is under the wall we'll point you to [foundation repair](/calgary/foundation-repair/) first." },
      { type: "h3", title: "Loose and bulging brick", text: "Brick that moves when pushed, or a section of wall that bulges out, has lost its bond to the mortar or the wall behind it. We take down the loose area, check the ties and backing, and rebuild it plumb with new mortar." },
      { type: "h3", title: "Brick around windows, doors and steps", text: "Openings and steps take the most water and the most wear. We repair brick sills, soldier courses over windows, and brick steps and planters, and reset lintels where the brick above them has dropped." },
    ],
  },
  {
    heading: "Why Brick Breaks Down in Calgary",
    blocks: [
      { type: "p", text: "Calgary's winters are hard on brick. Chinooks can warm a wall above freezing in the middle of winter, so snowmelt soaks into the brick and mortar during the day and freezes again at night. Each freeze-thaw cycle opens small cracks a little wider, which is why damage usually shows first on south and west walls, under leaking gutters and downspouts, and anywhere snow piles against the wall." },
      { type: "p", text: "The other common cause is the wrong repair. Sealers that trap moisture, or patches done with mortar that's harder than the brick, push the stress into the brick itself, and the faces start to spall. Matching the mortar to the brick matters as much as the workmanship." },
    ],
  },
  {
    heading: "Matching Older Calgary Brick",
    blocks: [
      { type: "p", text: "Many homes in older communities such as Inglewood, Mount Royal, Sunnyside and Bridgeland were built with softer brick and lime-based mortar. Repairing them with modern Portland cement mortar can crack the original brick, because the new mortar doesn't flex or let moisture out the way the old mortar did." },
      { type: "p", text: "For these walls we use a softer mortar that suits the brick, match the colour and joint style to the original, and source reclaimed or closely matched brick where we can. The goal is a repair you can't pick out from the street. The same approach applies to old chimneys; our guide to [maintaining a 100-year-old chimney in Calgary](/blogs/maintaining-a-100-year-old-chimney-in-calgary/) covers it in more detail." },
    ],
  },
  {
    heading: "Repair, Repoint or Rebuild?",
    blocks: [
      {
        type: "table",
        head: ["What you see", "Usual repair"],
        rows: [
          ["A few cracked or spalled bricks", "Replace the damaged bricks and point the joints around them"],
          ["Sandy, cracked or missing mortar across a wall", "Repoint the affected area"],
          ["Stair-step cracks through the mortar", "Find and fix the cause of the movement, then repair the brick"],
          ["Loose or bulging section of wall", "Take down and rebuild that section"],
          ["Damage on the chimney above the roof", "[Chimney repair](/calgary/chimney-repair/): crown, cap, top courses and repointing"],
        ],
      },
      { type: "p", text: "Brick is only part of what we fix. Stone, block and larger restoration work are covered on our [masonry repair and restoration](/calgary/masonry-repair/) page." },
    ],
  },
  {
    heading: "Brick Veneer Repair in Calgary",
    blocks: [
      { type: "p", text: "Most brick houses in Calgary are brick veneer: a single layer of brick tied to a wood or block wall behind it, with an air gap between. Veneer fails differently from solid brick walls, and it's worth knowing the signs." },
      { type: "list", items: [
        "**Bulging or loose sections** often mean the metal ties holding the veneer to the wall have rusted or pulled out.",
        "**Cracks above windows and doors** usually come from a rusted or sagging steel lintel.",
        "**Damp or stained brick low on the wall** can mean blocked weep holes, so water trapped behind the veneer can't drain out.",
      ] },
      { type: "p", text: "We rebuild loose sections with new ties, replace or treat lintels, clear and restore weep holes, and repoint worn joints, matching the brick and mortar so the repair blends in." },
    ],
  },
];

const brickRepairFaqs = [
  {
    uuid: "faq-brick-repair-1",
    question: "What are the common signs that brickwork needs repair?",
    answers: [
      "Cracked or chipped bricks, crumbling mortar, loose bricks, damp, discolouration, or a section of wall that looks like it's shifting. Fixing these early keeps the damage from spreading.",
    ],
  },
  {
    uuid: "faq-brick-repair-2",
    question: "What's the difference between tuckpointing and repointing?",
    answers: [
      "In everyday use, both mean removing failed mortar and replacing it with fresh mortar. Strictly, tuckpointing also adds a fine line along the joint for a crisp finish. Most brick repair is repointing, with the new mortar matched to the colour and joint style of the existing wall. More in our guide to [tuckpointing and repointing](/blogs/tuckpointing-repointing-calgary/).",
    ],
  },
  {
    uuid: "faq-brick-repair-3",
    question: "Can you replace just a few damaged bricks?",
    answers: [
      "Yes. Cracked or spalled bricks can be cut out one at a time and replaced with matching brick, as long as the surrounding wall is stable. It's one of the most common repairs we do.",
    ],
  },
  {
    uuid: "faq-brick-repair-4",
    question: "What causes bricks to crack in Calgary?",
    answers: [
      "Mostly water and freeze-thaw: water soaks into the brick or mortar, freezes and expands. Settlement under the wall and mortar that's harder than the brick around it can also crack bricks. We find the cause before repairing, so the damage doesn't come back.",
    ],
  },
  {
    uuid: "faq-brick-repair-5",
    question: "Do you repair both residential and commercial brickwork?",
    answers: [
      "Yes. We repair brick on homes and commercial buildings, and fit the repair to the size, condition and construction of the job.",
    ],
  },
  {
    uuid: "faq-brick-repair-6",
    question: "How much does brick repair cost?",
    answers: [
      "It depends on how many bricks or how much mortar needs replacing, the height and access, and how hard the brick is to match. We give you a clear quote after an inspection.",
    ],
  },
  {
    uuid: "faq-brick-repair-7",
    question: "What is brick spalling, and can spalled brick be fixed?",
    answers: [
      "Spalling is when the face of a brick flakes or breaks off, usually after water inside it freezes. Spalled brick can't be repaired in place; it needs to be cut out and replaced with a matching brick. Fixing whatever let the water in, such as failed mortar, a leaking gutter or a bad sealer, stops it from happening again.",
    ],
  },
  {
    uuid: "faq-brick-repair-8",
    question: "Should I seal my brick after it's repaired?",
    answers: [
      "Usually not. Brick needs to dry out, and many sealers trap moisture inside, which can make spalling worse. If a wall keeps getting wet, it's better to fix the source of the water first. If a water repellent is right for your wall, use a breathable one made for masonry.",
    ],
  },
  {
    uuid: "faq-brick-repair-9",
    question: "When can brick be repaired in Calgary?",
    answers: [
      "Most brick and mortar work is done from spring to fall, because mortar needs temperatures above freezing to cure. Small repairs can sometimes be done in mild winter weather with heating and protection. If you notice damage in winter, send us photos so we can plan the repair before the next freeze-thaw season.",
    ],
  },
];

const brickRepairProcessSteps = [
  {
    image: "/images/services/service/brick_repair/2.webp",
    title: "Inspect the Brickwork",
    text: "We check the bricks, the mortar and the overall condition of the wall.",
  },
  {
    image: "/images/services/service/brick_repair/3.webp",
    title: "Assess the Damage",
    text: "We work out the right repair.",
  },
  {
    image: "/images/services/service/brick_repair/4.webp",
    title: "Repair the Brickwork",
    text: "We replace damaged bricks and repair worn mortar.",
  },
  {
    image: "/images/services/service/brick_repair/5.webp",
    title: "Final Quality Check",
    text: "We check the repair for strength and a clean finish.",
  },
];

export const metadata = buildMetadata({
  title: "Brick Repair Calgary – Spalled Brick & Repointing – DMG",
  description:
    "Brick repair in Calgary for cracked, spalled and loose brick, with mortar matched for a clean finish. Request a quote or call 1-403-619-8727.",
  path: "/calgary/brick-repair/",
  image: "/images/services/service/brick_repair/1.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/calgary/brick-repair/")} />

      <Navbar />

      <PageTitle title="Brick Repair" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent
        mainImage="/images/services/service/brick_repair/1.webp"
        title="Brick Repair in Calgary: Cracked Brick, Spalling & Mortar Repair"
        description="Damaged brick doesn't fix itself. Moisture, temperature swings and a building settling over the years crack bricks and break down the mortar, and the damage gets worse each winter. DMG Masonry repairs brick walls and [brick chimneys](/calgary/chimney-repair/) on homes and commercial buildings in Calgary."
        paragraphs={[
          "Cracked bricks, crumbling mortar joints, loose bricks and weather damage are all common as buildings age. Before we repair anything, we look for the cause, so we're fixing the problem and not just covering it up.",
          "Repairing brick early keeps the damage from spreading and helps keep water out of the wall.",
        ]}
        benefits={[
          "Brick wall repairs",
          "Homes and commercial buildings",
          "Brick repointing",
          "Repairs that match your brick",
        ]}
        extraParagraphs={[
          "We start with an inspection: the damaged bricks, the mortar joints and the masonry around them. The age and construction of the building decide which repair suits it best.",
          "Good brick repair is more than swapping out a damaged brick. We restore the strength of the wall and keep the repair in line with the rest of it, whether that means replacing cracked bricks or repointing worn mortar.",
        ]}
        sections={brickRepairSections}
      />

      <ProcessSteps
        title="Our Brick Repair Process in Calgary"
        steps={brickRepairProcessSteps}
      />

      <WhyChooseUs
        image="/images/services/service/brick_repair/8.webp"
        title="Brickwork Repair for Homes and Businesses in Calgary"
        description="Brick damage left alone only gets worse. We repair brickwork for homes and businesses across Calgary, so the wall stays sound and protected from the weather."
        listItems={[
          "Brick damage assessment",
          "Brick repairs",
          "Precision repointing",
          "Homes and businesses",
        ]}
        buttonText="See What We Do"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={brickRepairFaqs}
        title="Brick Repair Calgary: FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/brick_repair/9.webp"
          title="Request a Brick Repair Quote in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Tell us what's wrong with your brick and we'll arrange a look. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
