"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const capabilities = [
  {
    number: "01",
    title: "Enterprise Process Automation",
    description:
      "We design and implement end-to-end automation systems that eliminate operational bottlenecks, reduce manual processing overhead, and create measurable efficiency gains across business functions.",
  },
  {
    number: "02",
    title: "Operational Intelligence",
    description:
      "We build decision-support systems and analytical infrastructure that convert operational data into structured, actionable intelligence — enabling organizations to respond with greater precision and speed.",
  },
  {
    number: "03",
    title: "Workflow Infrastructure",
    description:
      "We architect and deploy workflow management systems that coordinate complex, multi-step processes across departments, platforms, and data sources with reliability and full auditability.",
  },
  {
    number: "04",
    title: "Systems Integration",
    description:
      "We connect disparate business systems, data pipelines, and operational tools into coherent, unified workflows — eliminating fragmentation and reducing operational overhead at its source.",
  },
];

export default function WhatWeDo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="capabilities"
      ref={ref}
      className="py-28 lg:py-36"
      style={{
        backgroundColor: "#0F1525",
        borderTop: "1px solid rgba(37,45,69,0.6)",
        borderBottom: "1px solid rgba(37,45,69,0.6)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-6"
        >
          <span
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#C9A84C" }}
          >
            02 / Capabilities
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
            What We Build
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-[14px] max-w-sm"
            style={{ color: "#6B6560", lineHeight: 1.7 }}
          >
            Viko Holdings develops and deploys operational systems across four
            interconnected disciplines.
          </motion.p>
        </div>

        {/* Capability grid */}
        <div className="grid md:grid-cols-2 gap-px"
          style={{ backgroundColor: "rgba(37,45,69,0.4)" }}
        >
          {capabilities.map(({ number, title, description }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: 0.15 + i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group p-8 lg:p-10 transition-colors duration-200"
              style={{ backgroundColor: "#0F1525" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.backgroundColor =
                  "#151C30";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.backgroundColor =
                  "#0F1525";
              }}
            >
              <div
                className="text-[11px] font-semibold tracking-[0.2em] mb-5"
                style={{ color: "rgba(201,168,76,0.6)" }}
              >
                {number}
              </div>
              <h3
                className="text-[17px] font-medium mb-4 leading-snug"
                style={{ color: "#F0EDE6" }}
              >
                {title}
              </h3>
              <p
                className="text-[14px] leading-relaxed"
                style={{ color: "#6B6560" }}
              >
                {description}
              </p>
              <div
                className="mt-6 h-px transition-all duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(to right, rgba(201,168,76,0.4), transparent)",
                  opacity: 0,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
