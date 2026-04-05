import Image from "next/image";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata = {
  title: "Commitment & Sustainability | D. Navinchandra Gems B.V.",
  description:
    "Committed to pipeline integrity, responsible practice, ethical manufacturing, and progressive sustainability in the diamond industry.",
};

const complianceFrameworks = [
  {
    title: "OECD Due Diligence",
    description:
      "Adherence to the OECD Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas.",
    icon: "01",
    href: "https://www.oecd.org/en/publications/oecd-due-diligence-guidance-for-responsible-supply-chains-of-minerals-from-conflict-affected-and-high-risk-areas_9789264252479-en.html",
  },
  {
    title: "Kimberley Process",
    description:
      "International certification scheme preventing the flow of conflict diamonds into the legitimate market.",
    icon: "02",
    href: "https://www.kimberleyprocess.com/",
  },
  {
    title: "World Diamond Council",
    description:
      "Full compliance with the System of Warranties ensuring ethical practice throughout the entire supply chain.",
    icon: "03",
    href: "https://www.worlddiamondcouncil.org/system-of-warranties/",
  },
  {
    title: "De Beers Best Practice",
    description:
      "Audited and approved processes compliant with the De Beers Group Best Practice Principle.",
    icon: "04",
    href: "https://www.debeersgroup.com/sustainability/best-practice-principles",
  },
];

const sustainablePractices = [
  {
    title: "Solar-Powered Manufacturing",
    description:
      "Our newest facility utilises solar power as part of a long-term drive towards clean energy across all operations.",
  },
  {
    title: "Female-Focused Operations",
    description:
      "Built the most female-focused diamond manufacturing operation in India, championing workplace equality and opportunity.",
  },
  {
    title: "Carbon Emission Assessment",
    description:
      "Currently assessing carbon emissions over a three-year period across all sales offices and manufacturing facilities.",
  },
  {
    title: "Sustainable Factory Design",
    description:
      "Our state-of-the-art factory places sustainability at its core, with energy-efficient systems and responsible resource management.",
  },
];

const communityOrganisations = [
  {
    title: "Friends of Tribals Society",
    subtitle: "Gandhi Peace Prize 2019",
    description:
      "A volunteer organisation committed to uplifting underprivileged rural and tribal masses in India through a five-fold education programme focused on functional literacy, health care, development education, empowerment, and ethics.",
    image: "/images/friends-tribals.png",
    alt: "Friends of Tribals Society",
  },
  {
    title: "Jivan Jyot Drug Bank",
    subtitle: "Healthcare for All",
    description:
      "An organisation providing better and affordable healthcare opportunities and medicines to the poor and underprivileged, including distributing expensive drugs, operating dialysis machines, and running an eye care hospital.",
    image: "/images/jivan-jyot.png",
    alt: "Jivan Jyot Drug Bank",
  },
];

export default function CommitmentPage() {
  return (
    <div className="page--padded">
      <PageHero
        title="Commitment & Sustainability"
        subtitle="Our Promise"
        video="https://www.youtube.com/watch?v=1WiMiBjWolY"
        titleClassName="max-w-none md:whitespace-nowrap"
      />

      {/* ── Pipeline Integrity ────────────────────── */}
      <section className="section">
        <div className="site-container">
          <div className="content-grid">
            <RevealOnScroll direction="left">
              <p className="section-label flow-label">Pipeline Integrity</p>
              <h2 className="font-display text-2xl md:text-3xl text-black leading-[1.3] tracking-wide flow-heading">
                Zero-Tolerance Policy Towards Contamination
              </h2>
              <div className="prose text-body">
                <p>
                  D. Navinchandra Gems is committed to pipeline integrity and
                  natural provenance. We adopt a zero-tolerance policy towards
                  contamination and have invested heavily in technology and
                  processes to ensure we have a sealed supply chain.
                </p>
                <p>
                  We track each stone individually and undertake rigorous
                  testing at each stage of processing. Our processes have been
                  audited and approved for De Beers&apos; Forevermark programme.
                </p>
              </div>
            </RevealOnScroll>

            <div className="card-grid">
              {complianceFrameworks.map((item, i) => (
                <RevealOnScroll key={item.icon} direction="right" delay={i * 100}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="card card--muted flex gap-8 group">
                      <span className="font-display text-gray-300 text-3xl tracking-wide shrink-0 group-hover:text-black transition-colors duration-500">
                        {item.icon}
                      </span>
                      <div>
                        <h3 className="font-display text-black text-[15px] tracking-wider mb-2">
                          {item.title}
                        </h3>
                        <p className="text-body-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Sustainable Practices ─────────────────── */}
      <section className="section section--muted">
        <div className="site-container">
          <RevealOnScroll>
            <div className="section-intro">
              <p className="section-label">Sustainability</p>
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide">
                Progressive &amp; Ethical Practices
              </h2>
              <p className="text-body">
                Our continuous improvements go far beyond technical capabilities.
                Our facilities are trailblazers in ethical and socially
                progressive practices, from clean energy to workplace equality.
              </p>
            </div>
          </RevealOnScroll>

          <div className="card-grid--4">
            {sustainablePractices.map((practice, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
                <div className="card card--bordered group h-full">
                  <div className="font-display text-gray-200 text-4xl tracking-wide mb-4 group-hover:text-black transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-black text-[15px] tracking-wider mb-3">
                    {practice.title}
                  </h3>
                  <p className="text-body-sm">
                    {practice.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community Investment ──────────────────── */}
      <section className="section">
        <div className="site-container">
          <RevealOnScroll>
            <div className="section-intro">
              <p className="section-label">Community Investment</p>
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide">
                Kalpana Dilip Mehta Foundation
              </h2>
              <p className="text-body">
                Founded in 2009, the Kalpana Dilip Mehta Foundation is committed
                to giving back to the community in meaningful and impactful
                ways.
              </p>
            </div>
          </RevealOnScroll>

          <div className="card-grid--2">
            {communityOrganisations.map((org, i) => (
              <RevealOnScroll key={i} direction={i === 0 ? "left" : "right"}>
                <div className="card card--bordered group h-full p-10 lg:p-14">
                  <div className="flex items-start gap-8 mb-8">
                    <Image
                      src={org.image}
                      alt={org.alt}
                      width={96}
                      height={96}
                      className="shrink-0 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div>
                      <h3 className="font-display text-black text-xl tracking-wider mb-2">
                        {org.title}
                      </h3>
                      <p className="section-label">{org.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-body">
                    {org.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
