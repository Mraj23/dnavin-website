import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";
import Timeline from "@/components/Timeline";
import StatCards from "@/components/StatCards";

export default function Home() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────── */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://vid.cdn-website.com/cc0ff9a4/videos/SIXx3xDSZuhtmngCqZcZ_Dng01-1-v.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="section-label !text-white/50 flow-label animate-fade-up">
            Established Since 1980
          </p>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-white leading-[1.2] tracking-wide animate-fade-up delay-200">
            Ultra-Premium Small-Polished Diamond Manufacturing
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 justify-center flow-cta animate-fade-up delay-400">
            <Link href="/diamonds" className="btn-primary">
              Explore Our Diamonds
            </Link>
            <Link href="/contact" className="btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in delay-600">
          <p className="font-body text-white/30 text-[9px] tracking-[0.3em] uppercase animate-pulse-gentle">
            Scroll
          </p>
          <div className="w-[1px] h-10 bg-white/20 overflow-hidden">
            <div className="w-full h-full bg-white/50 animate-scroll-line" />
          </div>
        </div>
      </section>

      {/* ── Who We Are ────────────────────────────── */}
      <section className="section">
        <div className="site-container">
          <div className="content-grid--wide">
            <div>
              <RevealOnScroll>
                <p className="section-label flow-label">Who We Are</p>
                <h2 className="font-display text-2xl md:text-3xl text-black leading-[1.3] tracking-wide flow-heading">
                  Pioneering Manufacturers of Ultra-Premium Small Polished Diamonds
                </h2>
              </RevealOnScroll>
              <RevealOnScroll delay={100}>
                <div className="prose text-body">
                  <p>
                    D. Navinchandra Gems specialises in manufacturing and delivering
                    ultra-premium, small polished diamonds. With over 40 years of
                    experience in the diamond industry, we not only have the
                    capabilities, but also the confidence to cut and polish at an
                    unparalleled quality.
                  </p>
                  <p>
                    Through the use of our state-of-the-art technology we are
                    able to take commercial and makeable rough diamonds and
                    transform them into luxury, high-end products. This expertise
                    allows D. Navinchandra Gems to be a leading supplier to many
                    prestigious jewellery and watch houses across Europe and Asia.
                  </p>
                  <p>
                    We are pioneering manufacturers for small polished diamonds
                    &mdash; committed to improving our products by pushing
                    manufacturing standards ever higher. We invest heavily in
                    R&amp;D and consistently implement new technologies to remain
                    on the leading edge.
                  </p>
                </div>
                <div className="flow-cta">
                  <Link href="/diamonds" className="arrow-link">
                    <span>View Our Diamonds</span>
                    <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                      <path d="M0 5h18M14 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
                    </svg>
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            <StatCards />
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────── */}
      <section className="section section--muted section--timeline">
        <div className="site-container">
          <RevealOnScroll>
            <div className="section-intro section-intro--timeline">
              <p className="section-label">Our Journey</p>
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide">
                A Legacy of Excellence
              </h2>
            </div>
          </RevealOnScroll>
          <div className="w-full">
            <Timeline />
          </div>
        </div>
      </section>

      {/* ── Accreditations ────────────────────────── */}
      <section className="section">
        <div className="site-container">
          <div className="content-grid--wide" style={{ direction: "rtl" }}>
            {/* Text — right side */}
            <RevealOnScroll direction="right">
              <div style={{ direction: "ltr" }}>
                <p className="section-label flow-label">Recognition &amp; Responsibility</p>
                <h2 className="font-display text-2xl md:text-3xl text-black leading-[1.3] tracking-wide flow-heading">
                  Accredited by the World&rsquo;s Leading Diamond Organisations
                </h2>
                <div className="prose text-body">
                  <p>
                    Our accreditations reflect the trust placed in us across the
                    industry &mdash; from responsible sourcing and pipeline integrity
                    to sustainable manufacturing and ethical practice.
                  </p>
                  <p>
                    We are proud members and certificate holders of the world&rsquo;s
                    leading diamond and jewellery organisations, upholding their
                    standards at every stage of our operations.
                  </p>
                </div>
                <div className="flow-cta">
                  <Link href="/commitment" className="arrow-link">
                    <span>Our Commitment &amp; Sustainability</span>
                    <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                      <path d="M0 5h18M14 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
                    </svg>
                  </Link>
                </div>
              </div>
            </RevealOnScroll>

            {/* Logo cards — left side */}
            <div
              className="grid w-full max-w-sm sm:max-w-md lg:max-w-full gap-4 sm:gap-5 self-center"
              style={{ direction: "ltr" }}
            >
              {[
                {
                  src: "/images/sightholder-dark.png",
                  alt: "De Beers Sightholder",
                  width: 168,
                  height: 74,
                  cardClass: "card--muted",
                  imageClass: "w-full max-w-[10rem] sm:max-w-[11rem] object-contain opacity-70 transition-opacity duration-500 hover:opacity-100",
                },
                {
                  src: "/images/resposible-jewel.png",
                  alt: "Responsible Jewellery Council",
                  width: 152,
                  height: 152,
                  cardClass: "card--dark",
                  imageClass: "w-full max-w-[8.5rem] sm:max-w-[9rem] object-contain opacity-95 transition-opacity duration-500 hover:opacity-100",
                },
                {
                  src: "/images/select-diamantaire.jpg",
                  alt: "Rio Tinto Select Diamantaire",
                  width: 110,
                  height: 110,
                  cardClass: "card--muted",
                  imageClass: "w-full max-w-[7rem] sm:max-w-[7.5rem] object-contain opacity-75 transition-opacity duration-500 hover:opacity-100",
                },
              ].map((logo, i) => (
                <RevealOnScroll key={i} direction="left" delay={i * 120}>
                  <div
                    className={`card ${logo.cardClass} flex h-[7.25rem] sm:h-[8rem] w-full items-center justify-center px-6 py-5 sm:px-8 sm:py-6`}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                      className={logo.imageClass}
                    />
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
