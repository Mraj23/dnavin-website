import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata = {
  title: "Contact Us | D. Navinchandra Gems B.V.",
  description:
    "Get in touch with D. Navinchandra Gems. Offices in Antwerp, Belgium and manufacturing facilities in India.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="Contact"
        video="/videos/diamond-sorting.mp4"
        poster="/images/video-poster.jpg"
      />
    <div className="page--padded">
      <section className="section">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <RevealOnScroll direction="left">
              <div className="card card--dark lg:row-span-2 h-full flex flex-col">
                <p className="section-label !text-white/40 mb-6">Head Office</p>
                <h2 className="font-display text-2xl tracking-wide flow-heading">
                  D. Navinchandra Gems BV
                </h2>
                <div className="space-y-6 text-body-sm-light flex-1">
                  <div>
                    <p className="text-white/25 text-[10px] tracking-[0.25em] uppercase mb-3 font-body">
                      Address
                    </p>
                    <p>Hovenierstraat 30,</p>
                    <p>Office 341, PB 161</p>
                    <p>2018 Antwerp, Belgium</p>
                  </div>
                  <div>
                    <p className="text-white/25 text-[10px] tracking-[0.25em] uppercase mb-3 font-body">
                      Phone
                    </p>
                    <p>
                      Tel:{" "}
                      <a
                        href="tel:+3234004311"
                        className="hover:text-white transition-colors duration-300"
                      >
                        +32 3 400 43 11
                      </a>
                    </p>
                    <p>Fax: +32 3 225 11 32</p>
                  </div>
                  <div>
                    <p className="text-white/25 text-[10px] tracking-[0.25em] uppercase mb-3 font-body">
                      Contact
                    </p>
                    <div className="space-y-5">
                      <div>
                        <p className="text-white">Mihir Mehta</p>
                        <p>
                          <a
                            href="mailto:mihir.mehta@dnavinchandra.be"
                            className="hover:text-white transition-colors duration-300"
                          >
                            mihir.mehta@dnavinchandra.be
                          </a>
                        </p>
                        <p>
                          <a
                            href="tel:+32475239827"
                            className="hover:text-white transition-colors duration-300"
                          >
                            +32 475 239 827
                          </a>
                        </p>
                      </div>
                      <div>
                        <p className="text-white">Rushin Choksi</p>
                        <p>
                          <a
                            href="mailto:rushin.choksi@dnavinchandra.be"
                            className="hover:text-white transition-colors duration-300"
                          >
                            rushin.choksi@dnavinchandra.be
                          </a>
                        </p>
                        <p>
                          <a
                            href="tel:+32478566307"
                            className="hover:text-white transition-colors duration-300"
                          >
                            +32 478 566 307
                          </a>
                        </p>
                      </div>
                      <div>
                        <p className="text-white">Ajen Madhu</p>
                        <p>
                          <a
                            href="mailto:ajen.madhu@dvaninchandra.be"
                            className="hover:text-white transition-colors duration-300"
                          >
                            ajen.madhu@dvaninchandra.be
                          </a>
                        </p>
                        <p>
                          <a
                            href="tel:+32475303515"
                            className="hover:text-white transition-colors duration-300"
                          >
                            +32 475 303 515
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <div className="card card--muted h-full">
                <p className="section-label flow-label">Group Company</p>
                <h3 className="font-display text-xl text-black tracking-wider flow-heading">
                  Samarth Diamond
                </h3>
                <div className="space-y-2 text-body-sm">
                  <p>Samarth House, SH-215,</p>
                  <p>Paldi Road,</p>
                  <p>Visnagar, 384315</p>
                  <p>Gujarat, India</p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="card card--muted h-full">
                <p className="section-label flow-label">Group Company</p>
                <h3 className="font-display text-xl text-black tracking-wider flow-heading">
                  Akostar BV
                </h3>
                <div className="space-y-2 text-body-sm">
                  <p>Hovenierstraat 53,</p>
                  <p>Office 732-734</p>
                  <p>2018 Antwerp, Belgium</p>
                </div>
                <p className="text-caption mt-4">
                  Akostar Diamonds
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
