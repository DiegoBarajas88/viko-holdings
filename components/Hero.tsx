"use client";

import ParticleCanvas from "./ParticleCanvas";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 100% 70% at 50% -5%, rgba(201,168,76,0.05) 0%, transparent 65%), #0A0E1A",
        paddingTop: 80,
      }}
    >
      {/* Interactive particle background */}
      <ParticleCanvas />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{ background: "linear-gradient(to bottom, transparent, #0A0E1A)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        {/* Eyebrow */}
        <div className="animate-fade-up delay-100 inline-flex items-center gap-3 mb-10">
          <span
            className="block w-6 h-px"
            style={{ background: "rgba(201,168,76,0.6)" }}
          />
          <span
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#C9A84C" }}
          >
            Viko Holdings LLC · Detroit, Michigan
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="animate-fade-up delay-200 font-light text-[#F0EDE6] leading-[1.08] tracking-tight mb-8"
          style={{
            fontSize: "clamp(44px, 6.5vw, 84px)",
            letterSpacing: "-0.025em",
            maxWidth: 820,
          }}
        >
          Automation for Industry.
          <br />
          <span style={{ color: "#C9A84C" }}>Products Built to Scale.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="animate-fade-up delay-350 leading-relaxed mb-12"
          style={{
            color: "#A8A39A",
            fontSize: "clamp(15px, 1.5vw, 18px)",
            maxWidth: 520,
          }}
        >
          A technology holding company developing custom automation
          systems for traditional industries — and building specialized
          products of our own.
        </p>

        {/* CTA group */}
        <div className="animate-fade-up delay-500 flex flex-wrap items-center gap-5">
          <a
            href="#overview"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase px-6 py-3 rounded-sm transition-all duration-200"
            style={{
              backgroundColor: "rgba(201,168,76,0.12)",
              border: "1px solid rgba(201,168,76,0.4)",
              color: "#C9A84C",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.2)";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.12)";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)";
            }}
          >
            Explore What We Do
          </a>
          <a
            href="#ecosystem"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-200"
            style={{ color: "#6B6560" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#A8A39A")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6560")}
          >
            Our Ecosystem
            <span style={{ fontSize: 16, lineHeight: 1 }}>↓</span>
          </a>
        </div>

        {/* Footer strip */}
        <div
          className="animate-fade-up delay-650 mt-16 pt-8 flex flex-wrap items-center gap-4"
          style={{ borderTop: "1px solid rgba(37,45,69,0.7)" }}
        >
          <span
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "#6B6560" }}
          >
            Detroit, MI
          </span>
          <span className="w-px h-3 inline-block" style={{ background: "rgba(37,45,69,1)" }} />
          <span className="text-[10px] tracking-[0.1em]" style={{ color: "#6B6560" }}>
            Industry Automation
          </span>
          <span className="w-px h-3 inline-block" style={{ background: "rgba(37,45,69,1)" }} />
          <span className="text-[10px] tracking-[0.1em]" style={{ color: "#6B6560" }}>
            Own Products
          </span>
          <span className="w-px h-3 inline-block" style={{ background: "rgba(37,45,69,1)" }} />
          <span className="text-[10px] tracking-[0.1em]" style={{ color: "#6B6560" }}>
            Raaamp · Control-V
          </span>
        </div>
      </div>
    </section>
  );
}
