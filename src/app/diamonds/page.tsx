import Image from "next/image";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata = {
  title: "Our Diamonds | D. Navinchandra Gems B.V.",
  description:
    "Fine make small diamonds - ultra-premium, specialty and fine make round brilliant cuts from 0.005ct to 0.30ct.",
};

export default function DiamondsPage() {
  return (
    <div className="page--padded">
      <PageHero
        title="Fine Make Small Diamonds"
        subtitle="Our Diamonds"
        video="https://vid.cdn-website.com/cc0ff9a4/videos/t7o9xA0SxODio9bgrBs6_Dng02-1-v.mp4"
      />


      {/* ── Core Products ─────────────────────────── */}
      <section className="section section--muted">
        <div className="site-container">
          <div className="content-grid">
            <RevealOnScroll direction="left">
              <p className="section-label flow-label">
                Our Core Products
              </p>
              <h2 className="font-display text-2xl md:text-3xl text-black leading-[1.3] tracking-wide flow-heading">
                Round Brilliant Cuts in 0.005ct to 0.30ct
              </h2>
              <div className="prose text-body">
                <p>
                  Our core polished areas are small ultra-premium, specialty and
                  fine make round brilliant cuts in 0.005ct to 0.30ct sizes. We
                  understand our clients have unique needs and we provide
                  customised products that are polished to exact parameters.
                </p>
                <p>
                  Our polished diamonds are carefully assorted according to the
                  most stringent parameters to create precision parcels that
                  meet our customers&apos; most exacting requirements.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="right">
              <div className="img-hover-zoom aspect-[4/3] relative">
                <Image
                  src="/images/commitment-hero.jpg"
                  alt="Diamond quality inspection"
                  fill
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ── Hearts & Arrows ───────────────────────── */}
      <section className="section">
        <div className="site-container">
          <div className="content-grid">
            <RevealOnScroll direction="left">
              <div className="img-hover-zoom aspect-[4/3] relative">
                <Image
                  src="/images/diamond-cad.jpg"
                  alt="Diamond CAD precision cut"
                  fill
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="right">
              <div>
                <p className="section-label flow-label">Made to Measure</p>
                <h2 className="font-display text-2xl md:text-3xl text-black leading-[1.3] tracking-wide flow-heading">
                  Precision Hearts &amp; Arrows
                </h2>
                <div className="prose text-body">
                  <p>
                    One example of made-to-measure polished includes precision
                    hearts and arrows cut to specific requirements. We regularly
                    fulfill orders with very specific measures including narrow
                    colour, clarity and diameter.
                  </p>
                  <p>
                    Tailored and customised assortments are also available to
                    meet the unique specifications of our global clientele.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

    </div>
  );
}
