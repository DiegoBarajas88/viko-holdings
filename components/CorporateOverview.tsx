"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const paths = [
  {
    number: "01",
    tag: "For Established Industries",
    title: "Industry Automation",
    description:
      "We design and deploy custom automation systems for traditional industries. Our work reduces operational costs, integrates AI into existing processes, and modernizes operations without disrupting what already works.",
    brand: "Delivered through Raaamp",
  },
  {
    number: "02",
    tag: "Internal Product Development",
    title: "Own Products",
    description:
      "We build specialized tools and platforms that we own, develop, and take to market. Products designed for productivity and operational efficiency — like Control-V — born directly from our development ecosystem.",
    brand: "Includes Control-V",
  },
];

export default function CorporateOverview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="overview"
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
          className="flex items-center gap-3 mb-14"
        >
          <span
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#C9A84C" }}
          >
            01 / Corporate Overview
          </span>
        </motion.div>

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-light leading-tight tracking-tight"
            style={{
              fontSize: "clamp(28px, 3.5vw, 48px)",
              letterSpacing: "-0.02em",
              color: "#F0EDE6",
            }}
          >
            Technology Holding.
            <br />
            <span style={{ color: "#C9A84C" }}>Two Disciplines.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15px] leading-relaxed"
            style={{ color: "#A8A39A" }}
          >
            Viko Holdings LLC is a Detroit-based technology company. We develop
            automated solutions for traditional industries and build our own
            specialized products — under one holding structure.
          </motion.p>
        </div>

        {/* Two-path cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {paths.map(({ number, tag, title, description, brand }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.22 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-8 lg:p-10 rounded-sm flex flex-col gap-5"
              style={{
                backgroundColor: "#0F1525",
                border: "1px solid rgba(37,45,69,0.9)",
                borderTop: "2px solid rgba(201,168,76,0.45)",
              }}
            >
              {/* Number + tag */}
              <div className="flex items-center justify-between">
                <span
                  className="text-[42px] font-light leading-none tracking-tight"
                  style={{ color: "rgba(201,168,76,0.15)" }}
                >
                  {number}
                </span>
                <span
                  className="text-[9px] font-semibold tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm"
                  style={{
                    color: "#8B6F2E",
                    backgroundColor: "rgba(201,168,76,0.07)",
                    border: "1px solid rgba(201,168,76,0.15)",
                  }}
                >
                  {tag}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-[20px] font-medium leading-snug"
                style={{ color: "#F0EDE6", letterSpacing: "-0.01em" }}
              >
                {title}
              </h3>

              {/* Description */}
              <p
                className="text-[14px] leading-relaxed flex-1"
                style={{ color: "#6B6560" }}
              >
                {description}
              </p>

              {/* Brand link */}
              <div
                className="flex items-center gap-2 pt-2"
                style={{ borderTop: "1px solid rgba(37,45,69,0.8)" }}
              >
                <span
                  className="w-4 h-px"
                  style={{ backgroundColor: "rgba(201,168,76,0.4)" }}
                />
                <span
                  className="text-[11px] font-medium tracking-wide"
                  style={{ color: "rgba(201,168,76,0.7)" }}
                >
                  {brand}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
