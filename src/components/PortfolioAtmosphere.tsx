"use client";

export function PortfolioAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle Isometric Staggered Dot Constellation (No Square Grid) */}
      <div className="bg-atelier-dots absolute inset-0 opacity-75" />

      {/* Atmospheric Multi-Stop Silk Washes */}
      <div
        className="absolute -top-48 right-[-10%] h-[680px] w-[680px] rounded-full opacity-55 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 124, 102, 0.16) 0%, rgba(197, 223, 211, 0.18) 45%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[36%] left-[-14%] h-[600px] w-[600px] rounded-full opacity-50 blur-[135px]"
        style={{
          background:
            "radial-gradient(circle, rgba(196, 75, 40, 0.12) 0%, rgba(237, 184, 71, 0.12) 48%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-40 right-[12%] h-[560px] w-[560px] rounded-full opacity-55 blur-[125px]"
        style={{
          background:
            "radial-gradient(circle, rgba(237, 184, 71, 0.16) 0%, rgba(14, 124, 102, 0.1) 50%, transparent 75%)",
        }}
      />

      {/* Topographic Neural Contour & Orbital Telemetry Vectors */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <g fill="none" strokeLinecap="round">
          {/* Flowing Topographic Iso-Curves */}
          <path
            d="M-80,175 C210,95 430,275 740,185 C1040,98 1240,240 1520,145"
            stroke="#0E7C66"
            strokeOpacity="0.085"
            strokeWidth="1.15"
          />
          <path
            d="M-80,220 C235,140 460,320 770,232 C1065,148 1265,285 1520,192"
            stroke="#0E7C66"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
          <path
            d="M-60,575 C250,490 510,665 820,565 C1090,478 1275,605 1510,515"
            stroke="#C44B28"
            strokeOpacity="0.065"
            strokeWidth="1.1"
          />
          <path
            d="M-60,622 C270,540 535,710 850,612 C1115,528 1295,648 1510,562"
            stroke="#142220"
            strokeOpacity="0.045"
            strokeWidth="0.9"
          />
          <path
            d="M-40,810 C320,730 620,865 960,775 C1190,715 1350,800 1500,740"
            stroke="#0E7C66"
            strokeOpacity="0.06"
            strokeWidth="1"
          />

          {/* Orbital Telemetry Arcs */}
          <circle
            cx="1210"
            cy="220"
            r="260"
            stroke="#0E7C66"
            strokeOpacity="0.055"
            strokeWidth="1"
            strokeDasharray="5 9"
          />
          <circle
            cx="1210"
            cy="220"
            r="175"
            stroke="#C44B28"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
          <circle
            cx="210"
            cy="690"
            r="210"
            stroke="#142220"
            strokeOpacity="0.045"
            strokeWidth="1"
            strokeDasharray="3 10"
          />
        </g>

        {/* Minimal Sculptural Reticle Nodes */}
        <g fill="#0E7C66" fillOpacity="0.16">
          <circle cx="740" cy="185" r="2.5" />
          <circle cx="1055" cy="182" r="2" />
          <circle cx="820" cy="565" r="2.5" />
        </g>
        <g fill="#C44B28" fillOpacity="0.18">
          <circle cx="430" cy="215" r="2.2" />
          <circle cx="290" cy="570" r="2.5" />
          <circle cx="1180" cy="480" r="2" />
        </g>
      </svg>
    </div>
  );
}
