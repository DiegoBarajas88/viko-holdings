"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const differentiators = [
  {
    number: "01",
    title: "Precision Over Scale",
    description:
      "We do not build for feature breadth. We build to solve specific operational problems with measurable, predefined outcomes. Every system we deploy has a defined mission and a defined measure of success.",
  },
  {
    number: "02",
    title: "Enterprise-Grade Execution",
    description:
      "Every engagement is structured with the documentation, governance standards, and delivery discipline expected at the enterprise level — regardless of the organization's size or stage of growth.",
  },
  {
    number: "03",
    title: "System-Level Thinking",
    description:
      "We approach automation as an operational discipline, not a software project. Our architectures account for organizational behavior, process interdependencies, and long-term operational continuity.",
  },
  {
    number: "04",
    title: "Technology-Agnostic Design",
    description:
      "We are not aligned to any specific platform, stack, or vendor. Our solutions are architected to extend and optimize the client's existing infrastructure — not to replace it with proprietary lock-in.",
  },
  {
    number: "05",
    title: "Institutional Accountability",
    description:
      "As a structured holding company with defined operating brands and governance standards, Viko Holdings LLC brings institutional accountability to its client relationships — with clear organizational responsibility at every stage.",
  },
];

export default function WhyViko() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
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
            05 / Differentiation
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24 items-start">
          {/* Left: heading */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-light leading-tight tracking-tight mb-6"
              style={{
                fontSize: "clamp(28px, 3.5vw, 44px)",
                letterSpacing: "-0.02em",
                color: "#F0EDE6",
              }}
            >
              Why Organizations
              <br />
              Choose{" "}
              <span style={{ color: "#C9A84C" }}>Viko</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14px] leading-relaxed"
              style={{ color: "#6B6560" }}
            >
              We operate with the discipline, structure, and institutional
              accountability of an organization building for the long term.
            </motion.p>
          </div>

          {/* Right: differentiator list */}
          <div className="flex flex-col gap-0">
            {differentiators.map(({ number, title, description }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group py-7 flex gap-5 transition-colors duration-200"
                style={{
                  borderBottom: "1px solid rgba(37,45,69,0.6)",
                }}
              >
                <span
                  className="text-[10px] font-semibold tracking-[0.15em] mt-0.5 flex-shrink-0 w-6"
                  style={{ color: "rgba(201,168,76,0.45)" }}
                >
                  {number}
                </span>
                <div>
                  <h3
                    className="text-[15px] font-medium mb-2"
                    style={{ color: "#F0EDE6" }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-[13px] leading-relaxed"
                    style={{ color: "#6B6560" }}
                  >
                    {description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
