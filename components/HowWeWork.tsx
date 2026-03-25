"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Operational Assessment",
    description:
      "We begin with a structured review of the client's operational landscape — mapping workflows, identifying inefficiencies, and establishing quantifiable baselines against which all improvement will be measured.",
  },
  {
    number: "02",
    title: "System Architecture",
    description:
      "Our team designs a tailored automation solution aligned to the organization's specific processes, compliance requirements, and technical infrastructure — before a single line of code is written.",
  },
  {
    number: "03",
    title: "Phased Deployment",
    description:
      "We implement automation systems in structured phases, with validation and stakeholder review at each stage. Deployment is managed to minimize disruption while maximizing organizational adoption and system integrity.",
  },
  {
    number: "04",
    title: "Monitoring & Optimization",
    description:
      "Deployed systems are measured against defined performance benchmarks. We provide ongoing optimization to ensure that operational gains are compounded over time rather than degraded by organizational change.",
  },
];

export default function HowWeWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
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
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#C9A84C" }}
          >
            04 / Methodology
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24 items-start">
          {/* Left column: heading */}
          <div className="lg:sticky lg:top-24">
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
              Our Approach
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14px] leading-relaxed"
              style={{ color: "#6B6560" }}
            >
              Every engagement follows a structured, accountable process — from
              initial assessment through deployment and long-term optimization.
            </motion.p>
          </div>

          {/* Right column: steps */}
          <div className="flex flex-col">
            {steps.map(({ number, title, description }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex gap-6 pb-10"
                style={{
                  borderBottom:
                    i < steps.length - 1
                      ? "1px solid rgba(37,45,69,0.7)"
                      : "none",
                  marginBottom: i < steps.length - 1 ? "2.5rem" : 0,
                }}
              >
                {/* Number with connecting line */}
                <div className="flex flex-col items-center">
                  <div
                    className="text-[11px] font-semibold tracking-[0.15em] w-10 h-10 flex items-center justify-center rounded-sm flex-shrink-0"
                    style={{
                      color: "#C9A84C",
                      backgroundColor: "rgba(201,168,76,0.08)",
                      border: "1px solid rgba(201,168,76,0.2)",
                    }}
                  >
                    {number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <h3
                    className="text-[16px] font-medium mb-3"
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
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
