"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Ecosystem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="ecosystem"
      ref={ref}
      className="py-28 lg:py-36"
      style={{ borderTop: "1px solid rgba(37,45,69,0.6)" }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#C9A84C" }}
          >
            03 / Our Ecosystem
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-light leading-tight tracking-tight"
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              letterSpacing: "-0.02em",
              color: "#F0EDE6",
            }}
          >
            The Viko Ecosystem
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-[14px] max-w-sm"
            style={{ color: "#6B6560", lineHeight: 1.7 }}
          >
            One holding company, two commercial paths. Each brand was built
            to address a specific problem — with its own focus, identity,
            and market.
          </motion.p>
        </div>

        {/* Ecosystem structure */}
        <div className="flex flex-col items-center">
          {/* Parent card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl"
          >
            <div
              className="p-8 lg:p-10 rounded-sm relative overflow-hidden"
              style={{
                backgroundColor: "#151C30",
                border: "1px solid rgba(201,168,76,0.35)",
                boxShadow: "0 0 40px rgba(201,168,76,0.06)",
              }}
            >
              {/* Corner decoration */}
              <div
                className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(201,168,76,0.06), transparent 70%)",
                }}
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="flex-1">
                  <div
                    className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.22em] uppercase mb-4 px-3 py-1.5 rounded-sm"
                    style={{
                      color: "#C9A84C",
                      backgroundColor: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.25)",
                    }}
                  >
                    Holding Company · Detroit, MI
                  </div>
                  <h3
                    className="text-[22px] lg:text-[26px] font-medium mb-4"
                    style={{ color: "#F0EDE6", letterSpacing: "-0.01em" }}
                  >
                    Viko Holdings LLC
                  </h3>
                  <p
                    className="text-[14px] leading-relaxed"
                    style={{ color: "#A8A39A" }}
                  >
                    Viko Holdings LLC is the Detroit-based technology company
                    behind both commercial paths. We set the product strategy,
                    develop the shared technical infrastructure, and direct the
                    growth of everything we build — from client-facing automation
                    to our own internal products. All brands, IP, and platforms
                    operate under Viko Holdings.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tree connector */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.55, ease: "easeOut" }}
            className="origin-top flex flex-col items-center"
          >
            <div
              className="w-px"
              style={{ height: 28, backgroundColor: "rgba(201,168,76,0.25)" }}
            />
            <div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: "rgba(201,168,76,0.4)",
                boxShadow: "0 0 6px rgba(201,168,76,0.3)",
              }}
            />
          </motion.div>

          {/* Horizontal branch */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.75, ease: "easeOut" }}
            className="origin-center w-full max-w-3xl relative"
          >
            {/* Horizontal line */}
            <div
              className="absolute top-0 left-1/4 right-1/4"
              style={{ height: 1, backgroundColor: "rgba(201,168,76,0.2)" }}
            />
            {/* Left drop */}
            <div
              className="absolute left-1/4 top-0"
              style={{
                width: 1,
                height: 24,
                backgroundColor: "rgba(201,168,76,0.2)",
                transform: "translateX(-50%)",
              }}
            />
            {/* Right drop */}
            <div
              className="absolute right-1/4 top-0"
              style={{
                width: 1,
                height: 24,
                backgroundColor: "rgba(201,168,76,0.2)",
                transform: "translateX(50%)",
              }}
            />
          </motion.div>

          {/* Spacer for drops */}
          <div style={{ height: 24 }} />

          {/* Child cards */}
          <div className="grid md:grid-cols-2 gap-5 w-full max-w-3xl">
            {/* Raaamp */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="p-7 lg:p-8 rounded-sm"
              style={{
                backgroundColor: "#0F1525",
                border: "1px solid rgba(37,45,69,0.9)",
                borderTop: "2px solid rgba(201,168,76,0.35)",
              }}
            >
              <div
                className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.2em] uppercase mb-4 px-2.5 py-1 rounded-sm"
                style={{
                  color: "#8B6F2E",
                  backgroundColor: "rgba(201,168,76,0.06)",
                  border: "1px solid rgba(201,168,76,0.15)",
                }}
              >
                Industry Automation · Path 01
              </div>
              <div
                className="text-[9px] font-medium tracking-[0.15em] uppercase mb-1"
                style={{ color: "rgba(107,101,96,0.7)" }}
              >
                A Viko Holdings Company
              </div>
              <div className="flex items-baseline gap-3 mb-4">
                <h3
                  className="text-[20px] font-medium"
                  style={{ color: "#F0EDE6", letterSpacing: "-0.01em" }}
                >
                  Raaamp
                </h3>
                <a
                  href="https://raaamp.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] transition-colors duration-200"
                  style={{ color: "rgba(201,168,76,0.5)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(201,168,76,0.5)")}
                >
                  raaamp.co ↗
                </a>
              </div>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: "#6B6560" }}
              >
                Raaamp is our commercial brand for industry automation. Through
                Raaamp, we deploy custom automation systems for traditional
                businesses — reducing costs, integrating AI, and modernizing
                operations. This is the brand clients in manufacturing,
                logistics, and operations engage with directly.
              </p>
            </motion.div>

            {/* Control-V */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="p-7 lg:p-8 rounded-sm"
              style={{
                backgroundColor: "#0F1525",
                border: "1px solid rgba(37,45,69,0.9)",
                borderTop: "2px solid rgba(201,168,76,0.2)",
              }}
            >
              <div
                className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.2em] uppercase mb-4 px-2.5 py-1 rounded-sm"
                style={{
                  color: "#8B6F2E",
                  backgroundColor: "rgba(201,168,76,0.06)",
                  border: "1px solid rgba(201,168,76,0.15)",
                }}
              >
                Own Products · Path 02
              </div>
              <div
                className="text-[9px] font-medium tracking-[0.15em] uppercase mb-1"
                style={{ color: "rgba(107,101,96,0.7)" }}
              >
                A Viko Holdings Company
              </div>
              <div className="flex items-baseline gap-3 mb-4">
                <h3
                  className="text-[20px] font-medium"
                  style={{ color: "#F0EDE6", letterSpacing: "-0.01em" }}
                >
                  Control-V
                </h3>
                <a
                  href="https://control-v.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] transition-colors duration-200"
                  style={{ color: "rgba(201,168,76,0.5)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(201,168,76,0.5)")}
                >
                  control-v.info ↗
                </a>
              </div>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: "#6B6560" }}
              >
                Control-V is a product we build and own. Born from our own
                development work, it addresses productivity and operational
                efficiency for teams and workflows. It's the first of our
                internally developed tools — a platform we design, ship, and
                scale under the Viko Holdings umbrella.
              </p>
            </motion.div>
          </div>

          {/* Legal relationship note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-8 text-center"
          >
            <p
              className="text-[11px] tracking-wide"
              style={{ color: "#6B6560" }}
            >
              Raaamp and Control-V are operating brands of Viko Holdings LLC.
              All intellectual property is owned by Viko Holdings LLC.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
