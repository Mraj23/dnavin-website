import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="section site-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/images/main-logo.svg"
                alt="D. Navinchandra Gems"
                width={36}
                height={36}
                className="brightness-0 invert"
              />
              <div>
                <p className="font-display text-[13px] tracking-[0.2em] text-white uppercase">
                  D. Navinchandra
                </p>
                <p className="font-body text-[9px] tracking-[0.15em] text-white/40 uppercase mt-0.5">
                  Gems B.V.
                </p>
              </div>
            </div>
            <p className="text-body-sm-light max-w-sm">
              Specialising in manufacturing and delivering ultra-premium, small
              polished diamonds for over 40 years.
            </p>
            <p className="text-caption !text-white/20 mt-6">
              &copy; 2026 D. Navinchandra. All rights reserved.
            </p>
          </div>

          <div className="md:col-span-3">
            <nav className="flex flex-col gap-4">
              {[
                { href: "/about", label: "About Us" },
                { href: "/diamonds", label: "Our Diamonds" },
                { href: "/commitment", label: "Commitment & Sustainability" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-body-sm-light hover:text-white transition-colors duration-300 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <div className="space-y-3 text-body-sm-light">
              <p>Hovenierstraat 30, Office 341</p>
              <p>PB 161, 2018 Antwerp, Belgium</p>
              <div className="pt-3">
                <p>
                  <a
                    href="tel:+3234004311"
                    className="hover:text-white transition-colors duration-300"
                  >
                    +32 3 400 43 11
                  </a>
                </p>
              </div>
              <p>
                <a
                  href="mailto:mihir.mehta@dnavinchandra.be"
                  className="hover:text-white transition-colors duration-300"
                >
                  mihir.mehta@dnavinchandra.be
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="site-container py-6 flex items-center justify-center sm:justify-end">
          <div className="flex items-center gap-8">
            <Link
              href="/commitment"
              className="text-caption !text-white/20 hover:!text-white/40 transition-colors duration-300"
            >
              Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
