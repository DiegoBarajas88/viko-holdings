"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(10, 14, 26, 0.92)" : "transparent",
        borderBottom: scrolled
          ? "1px solid rgba(37, 45, 69, 0.8)"
          : "1px solid transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Wordmark */}
          <a
            href="#"
            className="text-[11px] font-medium tracking-[0.18em] text-[#F0EDE6] hover:text-[#C9A84C] transition-colors duration-200"
          >
            VIKO HOLDINGS LLC
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-9">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[12px] text-[#A8A39A] hover:text-[#F0EDE6] transition-colors duration-200 tracking-wide"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center text-[10px] font-semibold tracking-[0.14em] text-[#C9A84C] border border-[rgba(201,168,76,0.35)] px-4 py-2 rounded-sm hover:bg-[rgba(201,168,76,0.08)] hover:border-[rgba(201,168,76,0.55)] transition-all duration-200"
          >
            GET IN TOUCH
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5 h-px bg-[#A8A39A] transition-all duration-200"
              style={{
                transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block w-5 h-px bg-[#A8A39A] transition-all duration-200"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-5 h-px bg-[#A8A39A] transition-all duration-200"
              style={{
                transform: menuOpen
                  ? "translateY(-6px) rotate(-45deg)"
                  : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            backgroundColor: "rgba(10, 14, 26, 0.97)",
            borderColor: "rgba(37, 45, 69, 0.8)",
          }}
        >
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-5">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[13px] text-[#A8A39A] hover:text-[#F0EDE6] transition-colors tracking-wide"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex self-start items-center text-[10px] font-semibold tracking-[0.14em] text-[#C9A84C] border border-[rgba(201,168,76,0.35)] px-4 py-2 rounded-sm"
              onClick={() => setMenuOpen(false)}
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
