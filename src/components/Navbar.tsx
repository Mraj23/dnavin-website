"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/diamonds", label: "Diamonds" },
  { href: "/commitment", label: "Commitment" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md"
          : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="site-container">
        <div className="flex items-center justify-between h-24 lg:h-28">
          <Link href="/" className="relative z-10 flex items-center gap-6">
            <Image
              src="/images/main-logo.svg"
              alt="D. Navinchandra Gems"
              width={80}
              height={80}
              className="brightness-0 invert"
            />
            <div className="hidden sm:block">
              <p className="font-display text-[16px] tracking-[0.2em] text-white uppercase">
                D. Navinchandra
              </p>
              <p className="font-body text-[11px] tracking-[0.15em] text-white/50 uppercase mt-1">
                Gems B.V.
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-8 py-3 group"
                >
                  <span
                    className={`font-body text-[14px] font-medium tracking-[0.15em] uppercase transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1px] bg-white transition-all duration-400 ease-out ${
                      isActive 
                        ? "scale-x-100 opacity-100" 
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                    style={{ transformOrigin: 'center' }}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-10 flex flex-col items-end gap-[5px] lg:hidden p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[1px] bg-white transition-all duration-500 origin-right ${
                mobileOpen ? "w-6 translate-y-[3px] -rotate-45" : "w-6"
              }`}
            />
            <span
              className={`block h-[1px] bg-white transition-all duration-500 ${
                mobileOpen ? "w-0 opacity-0" : "w-4"
              }`}
            />
            <span
              className={`block h-[1px] bg-white transition-all duration-500 origin-right ${
                mobileOpen ? "w-6 -translate-y-[3px] rotate-45" : "w-6"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-black transition-all duration-600 lg:hidden flex flex-col items-center justify-center ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-2xl tracking-[0.15em] uppercase transition-all duration-500 ${
                  isActive ? "text-white" : "text-white/40 hover:text-white"
                } ${mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{
                  transitionDelay: mobileOpen ? `${i * 0.06 + 0.2}s` : "0s",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
