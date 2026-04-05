import Image from "next/image";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata = {
  title: "Sustainability | D. Navinchandra Gems B.V.",
  description:
    "Leading sustainable practices in diamond manufacturing with renewable energy, ethical sourcing, and community investment.",
};

const environmentalInitiatives = [
  {
    title: "Renewable Energy",
    description:
      "100% solar-powered manufacturing facilities reducing carbon footprint and promoting clean energy adoption across our operations.",
    icon: "01",
  },
  {
    title: "Water Conservation",
    description:
      "Advanced water recycling systems and rainwater harvesting reduce water consumption by 40% in our manufacturing processes.",
    icon: "02",
  },
  {
    title: "Waste Reduction",
    description:
      "Zero-waste policy with comprehensive recycling programs and sustainable packaging solutions for all our products.",
    icon: "03",
  },
  {
    title: "Carbon Neutrality",
    description:
      "Committed to achieving carbon neutrality by 2030 through renewable energy and carbon offset programs.",
    icon: "04",
  },
];

const socialImpacts = [
  {
    title: "Gender Equality",
    description:
      "60% female workforce with equal pay policies and leadership development programs for women in manufacturing.",
  },
  {
    title: "Education Programs",
    description:
      "Skill development and literacy programs for local communities, benefiting over 2,000 individuals annually.",
  },
  {
    title: "Healthcare Access",
    description:
      "Free healthcare services and medical camps for employees and their families, extending to surrounding communities.",
  },
];

const certifications = [
  {
    title: "ISO 14001",
    subtitle: "Environmental Management",
    description: "Certified environmental management system ensuring continuous improvement in environmental performance.",
    image: "/images/responsible-jewel.webp",
  },
  {
    title: "RJC Certification",
    subtitle: "Responsible Jewellery Council",
    description: "Certified member maintaining the highest standards of responsible business practices in the jewelry supply chain.",
    image: "/images/resposible-jewel.png",
  },
];

export default function SustainabilityPage() {
  return (
    <div className="page--padded">
      <PageHero
        title="Sustainability"
        subtitle="Environmental Stewardship"
        image="/images/csr-factory.jpg"
      />

      {/* ── Environmental Initiatives ────────────────── */}
      <section className="section">
        <div className="site-container">
          <RevealOnScroll>
            <div className="section-intro">
              <p className="section-label">Environmental Impact</p>
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide">
                Leading Green Manufacturing
              </h2>
              <p className="text-body">
                Our commitment to environmental sustainability drives innovation
                in every aspect of our operations, from renewable energy to
                circular economy practices.
              </p>
            </div>
          </RevealOnScroll>

          <div className="card-grid">
            {environmentalInitiatives.map((item, i) => (
              <RevealOnScroll key={item.icon} direction="up" delay={i * 100}>
                <div className="card card--bordered flex gap-8 group h-full">
                  <span className="font-display text-gray-200 text-3xl tracking-wide shrink-0 group-hover:text-black transition-colors duration-500">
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
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Impact ─────────────────── */}
      <section className="section section--muted">
        <div className="site-container">
          <RevealOnScroll>
            <div className="section-intro">
              <p className="section-label">Social Responsibility</p>
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide">
                Empowering Communities
              </h2>
              <p className="text-body">
                Beyond environmental stewardship, we believe in creating
                positive social impact through inclusive employment, education,
                and community development programs.
              </p>
            </div>
          </RevealOnScroll>

          <div className="card-grid--3">
            {socialImpacts.map((impact, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
                <div className="card card--muted group h-full">
                  <div className="font-display text-gray-200 text-4xl tracking-wide mb-4 group-hover:text-black transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-black text-[15px] tracking-wider mb-3">
                    {impact.title}
                  </h3>
                  <p className="text-body-sm">
                    {impact.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ──────────────────── */}
      <section className="section">
        <div className="site-container">
          <RevealOnScroll>
            <div className="section-intro">
              <p className="section-label">Recognition</p>
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide">
                Certified Excellence
              </h2>
              <p className="text-body">
                Our sustainability efforts are recognized by leading
                international organizations through rigorous certification
                processes.
              </p>
            </div>
          </RevealOnScroll>

          <div className="card-grid--2">
            {certifications.map((cert, i) => (
              <RevealOnScroll key={i} direction={i === 0 ? "left" : "right"}>
                <div className="card card--bordered group h-full p-10 lg:p-14">
                  <div className="flex items-start gap-8 mb-8">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={96}
                      height={96}
                      className="shrink-0 transition-transform duration-500 group-hover:scale-105 object-contain"
                    />
                    <div>
                      <h3 className="font-display text-black text-xl tracking-wider mb-2">
                        {cert.title}
                      </h3>
                      <p className="section-label">{cert.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-body">
                    {cert.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Call to Action ──────────────────── */}
      <section className="section section--muted">
        <div className="site-container text-center">
          <RevealOnScroll>
            <div className="max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl text-black tracking-wide mb-6">
                Building a Sustainable Future
              </h2>
              <p className="text-body text-lg">
                Join us in our mission to transform the diamond industry through
                sustainable practices, ethical sourcing, and positive community
                impact. Together, we can create a more responsible future.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
