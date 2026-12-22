import Image from "next/image";
import Link from "next/link";

import ArrowList from "@/components/UI/ArrowList";
import LazyBackground from "./LazyBackground";
import ViewportImage from "./ViewportImage";
import { fadeUp } from "@/lib/aos";
import { renderInline } from "@/lib/richText";

import arrowShape from "../../../public/images/about/arrow-shape.png";
import aboutBgImg from "../../../public/images/main-banner/home/2.webp";
import aboutImg from "../../../public/images/main-banner/home/3.webp";
import archiTextImg from "../../../public/images/about/archi-text.png";
import arrowIcon from "../../../public/images/about/arrow.svg";

const highlights = [
  "Homes and commercial buildings",
  "Repairs, restoration and new builds",
  "Built for Calgary winters",
  "Custom work, designed around your property",
];

const introCopy =
  "DMG Masonry is a Calgary masonry contractor backed by more than 35 years in the trade. We handle [masonry repair and restoration](/calgary/masonry-repair/) and [brick repair](/calgary/brick-repair/), and we build custom [fireplaces](/calgary/fireplace-installation/), fire pits, [pizza ovens](/calgary/custom-pizza-oven/) and [outdoor kitchens](/outdoor-kitchen-contractor/) for homes and commercial properties. Request a quote, or call 1-403-619-8727.";

/** About block under the home hero. Carries the page's h1 (wording set by the
 *  client) because the hero tagline above is not a heading. */
export default function HomeAbout() {
  return (
    <div className="about-area ptb-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-4 col-md-12">
            <LazyBackground className="about-image-one" src={aboutBgImg.src} {...fadeUp(100)}>
              <div className="arrow-shape">
                <Image src={arrowShape} alt="" width={182} height={128} />
              </div>
            </LazyBackground>
          </div>

          <div className="col-lg-8 col-md-12">
            <div className="about-one-content" {...fadeUp(200)}>
              <div className="title">
                {/* Previous h1, kept in case the client wants it back:
                    Who We Are: Professional<span> Masonry Services</span> in Calgary */}
                <h1>
                  Masonry<span> Contractor</span> in Calgary: Repair, Restoration & Custom Builds
                </h1>
              </div>

              <div className="row justify-content-center">
                <div className="col-lg-5">
                  <div className="inner-image">
                    <ViewportImage
                      src={aboutImg}
                      alt="Concrete block walls of a home under construction"
                      width={690}
                      height={590}
                    />
                  </div>
                </div>

                <div className="col-lg-7">
                  <div className="inner-content">
                    <p>{renderInline(introCopy)}</p>

                    <ArrowList items={highlights} icon={arrowIcon} />

                    <div className="about-btn">
                      <Link href="/about-us" className="default-btn">
                        Get to Know Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-text-wrap">
        {/* Decorative blueprint lettering — empty alt so it's skipped by screen readers */}
        <Image src={archiTextImg} alt="" width={766} height={157} />
      </div>
    </div>
  );
}
