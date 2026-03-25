"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `New inquiry from ${fields.name} — Viko Holdings`,
          from_name: "Viko Holdings Website",
          name: fields.name,
          email: fields.email,
          message: fields.message,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to send.");

      setStatus("success");
      setFields({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 lg:py-36"
      style={{
        backgroundColor: "#0F1525",
        borderTop: "1px solid rgba(37,45,69,0.6)",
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
            06 / Contact
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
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
              Start a Conversation
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-[15px] leading-relaxed mb-4"
              style={{ color: "#A8A39A" }}
            >
              Interested in working with us, partnering, or learning more about
              what we build? Send us a message and we&apos;ll get back to you.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[13px]"
              style={{ color: "#6B6560" }}
            >
              We respond to all inquiries within two business days.
            </motion.p>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="p-8 lg:p-10 rounded-sm"
              style={{
                backgroundColor: "#151C30",
                border: "1px solid rgba(37,45,69,0.9)",
              }}
            >
              {status === "success" ? (
                /* Success state */
                <div className="flex flex-col items-start gap-4 py-6">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center"
                    style={{
                      backgroundColor: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.3)",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      stroke="#C9A84C"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 9 7 13 15 5" />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="text-[16px] font-medium mb-1"
                      style={{ color: "#F0EDE6" }}
                    >
                      Message sent.
                    </p>
                    <p className="text-[13px]" style={{ color: "#6B6560" }}>
                      We&apos;ll be in touch within two business days.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-[11px] tracking-[0.1em] transition-colors duration-200"
                    style={{ color: "rgba(201,168,76,0.6)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#C9A84C")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(201,168,76,0.6)")
                    }
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                /* Form */
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[10px] font-semibold tracking-[0.18em] uppercase mb-2"
                      style={{ color: "#6B6560" }}
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={fields.name}
                      onChange={handleChange}
                      className="form-field"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] font-semibold tracking-[0.18em] uppercase mb-2"
                      style={{ color: "#6B6560" }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@company.com"
                      value={fields.email}
                      onChange={handleChange}
                      className="form-field"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[10px] font-semibold tracking-[0.18em] uppercase mb-2"
                      style={{ color: "#6B6560" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your project or inquiry..."
                      value={fields.message}
                      onChange={handleChange}
                      className="form-field"
                    />
                  </div>

                  {/* Error message */}
                  {status === "error" && (
                    <p
                      className="text-[12px] leading-relaxed"
                      style={{ color: "#c97a4c" }}
                    >
                      {errorMsg}
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase px-6 py-3.5 rounded-sm transition-all duration-200 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.35)",
                      color: "#C9A84C",
                    }}
                    onMouseEnter={(e) => {
                      if (status !== "loading") {
                        e.currentTarget.style.backgroundColor =
                          "rgba(201,168,76,0.18)";
                        e.currentTarget.style.borderColor =
                          "rgba(201,168,76,0.6)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "rgba(201,168,76,0.1)";
                      e.currentTarget.style.borderColor =
                        "rgba(201,168,76,0.35)";
                    }}
                  >
                    {status === "loading" ? (
                      <>
                        <svg
                          className="animate-spin"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            strokeOpacity="0.25"
                          />
                          <path d="M12 2a10 10 0 0 1 10 10" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <span style={{ fontSize: 14 }}>→</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
