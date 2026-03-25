const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0A0E1A",
        borderTop: "1px solid rgba(37,45,69,0.8)",
      }}
    >
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div
              className="text-[11px] font-semibold tracking-[0.2em] mb-2"
              style={{ color: "#F0EDE6" }}
            >
              VIKO HOLDINGS LLC
            </div>
            <div
              className="text-[12px] mb-4"
              style={{ color: "#6B6560" }}
            >
              Technology Development · Detroit, Michigan
            </div>
            <div
              className="text-[11px] leading-relaxed mb-4"
              style={{ color: "#6B6560" }}
            >
              Industry automation systems and specialized
              products — developed and operated from Detroit.
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div
              className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-5"
              style={{ color: "#6B6560" }}
            >
              Navigation
            </div>
            <div className="flex flex-col gap-3">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="footer-link"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Corporate identity */}
          <div>
            <div
              className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-5"
              style={{ color: "#6B6560" }}
            >
              Corporate Structure
            </div>
            <div className="flex flex-col gap-4">
              {[
                {
                  role: "Parent Company",
                  name: "Viko Holdings LLC",
                  note: "Detroit, MI · United States",
                  url: "",
                },
                {
                  role: "Industry Automation",
                  name: "Raaamp",
                  note: "raaamp.co",
                  url: "https://raaamp.co",
                },
                {
                  role: "Own Products",
                  name: "Control-V",
                  note: "control-v.info",
                  url: "https://control-v.info",
                },
              ].map(({ role, name, note, url }) => (
                <div key={name}>
                  <div
                    className="text-[10px] tracking-[0.12em] uppercase mb-0.5"
                    style={{ color: "rgba(107,101,96,0.7)" }}
                  >
                    {role}
                  </div>
                  <div
                    className="text-[13px] font-medium"
                    style={{ color: "#A8A39A" }}
                  >
                    {name}
                  </div>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                      style={{ fontSize: 11 }}
                    >
                      {note} ↗
                    </a>
                  ) : (
                    <div
                      className="text-[11px]"
                      style={{ color: "rgba(107,101,96,0.7)" }}
                    >
                      {note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Address row */}
      <div style={{ borderTop: "1px solid rgba(37,45,69,0.6)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-[10px] font-semibold tracking-[0.18em] uppercase"
              style={{ color: "#6B6560" }}
            >
              Headquarters
            </span>
            <span
              className="w-px h-3 inline-block"
              style={{ backgroundColor: "rgba(37,45,69,1)" }}
            />
            <span className="text-[12px]" style={{ color: "#A8A39A" }}>
              Viko Holdings LLC
            </span>
            <span
              className="w-px h-3 inline-block"
              style={{ backgroundColor: "rgba(37,45,69,1)" }}
            />
            <span className="text-[12px]" style={{ color: "#6B6560" }}>
              6301 Michigan Ave, Detroit, MI 48210-2954
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(37,45,69,0.5)" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-5">
          <div className="flex flex-col lg:flex-row justify-between gap-4">
            <p className="text-[11px]" style={{ color: "#6B6560" }}>
              © 2025 Viko Holdings LLC. All rights reserved.
            </p>
            <p
              className="text-[11px] leading-relaxed"
              style={{ color: "rgba(107,101,96,0.7)" }}
            >
              Raaamp and Control-V are brands operated by Viko Holdings LLC.
              All products and intellectual property are owned by Viko Holdings LLC.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
