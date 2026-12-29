import React from "react";

export function RoomFloorPlan({ type = "private", areaSqFt = 240, compact = false }) {
  const stroke = "#2b3b39";
  const accent = "#0e4d54";
  const soft = "#dce7e7";

  return (
    <svg
      viewBox="0 0 420 260"
      width="100%"
      role="img"
      aria-label={`Architectural floor plan layout, ${areaSqFt} square feet`}
      style={{ display: "block", maxHeight: compact ? "170px" : "280px" }}
    >
      {/* Outer room shell */}
      <rect
        x="18"
        y="18"
        width="384"
        height="224"
        fill="#fafaf7"
        stroke={stroke}
        strokeWidth="3"
        rx="2"
      />
      {/* Subtle architectural grid */}
      <g stroke="#e6e6de" strokeWidth="1">
        <line x1="114" y1="20" x2="114" y2="240" />
        <line x1="210" y1="20" x2="210" y2="240" />
        <line x1="306" y1="20" x2="306" y2="240" />
        <line x1="20" y1="92" x2="400" y2="92" />
        <line x1="20" y1="166" x2="400" y2="166" />
      </g>

      {/* Window bar on right wall */}
      <line x1="402" y1="62" x2="402" y2="196" stroke={accent} strokeWidth="5" />

      {/* Attached bath partition bottom-left */}
      <rect x="18" y="156" width="102" height="86" fill={soft} stroke={stroke} strokeWidth="2" />
      <text x="69" y="198" textAnchor="middle" fill={stroke} fontSize="11" fontWeight="600">
        Bath
      </text>
      <circle cx="44" cy="218" r="10" fill="#fafaf7" stroke={stroke} strokeWidth="1.2" />

      {/* Wardrobe top-left */}
      <rect x="26" y="26" width="90" height="32" fill="#e8e8e0" stroke={stroke} strokeWidth="1.5" />
      <text x="71" y="46" textAnchor="middle" fill="#4b5552" fontSize="10">
        Wardrobe
      </text>

      {/* Entry door arc */}
      <path d="M126 242 v-34 a34 34 0 0 1 34 34" fill="none" stroke={stroke} strokeWidth="1.3" />

      {type === "private" || type === "private-balcony" || type === "suite" ? (
        <>
          {/* Queen/King Bed */}
          <rect x="160" y="34" width="128" height="104" fill="#ffffff" stroke={accent} strokeWidth="2" rx="3" />
          <rect x="172" y="42" width="46" height="22" fill="#e8efef" stroke={accent} strokeWidth="1.2" rx="2" />
          <rect x="230" y="42" width="46" height="22" fill="#e8efef" stroke={accent} strokeWidth="1.2" rx="2" />
          <text x="224" y="102" textAnchor="middle" fill={stroke} fontSize="11" fontWeight="500">
            {type === "suite" ? "King Bed" : "Queen Bed"}
          </text>
          {/* Study Desk by window */}
          <rect x="336" y="84" width="54" height="90" fill="#efefea" stroke={stroke} strokeWidth="1.5" />
          <text x="363" y="133" textAnchor="middle" fill="#4b5552" fontSize="10">
            Desk
          </text>
          {(type === "private-balcony" || type === "suite") && (
            <>
              <rect x="296" y="26" width="96" height="36" fill="#eef4ee" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="344" y="48" textAnchor="middle" fill={accent} fontSize="10" fontWeight="600">
                Balcony
              </text>
            </>
          )}
          {type === "suite" && (
            <>
              <rect x="196" y="176" width="108" height="44" fill="#efefea" stroke={stroke} strokeWidth="1.5" rx="4" />
              <text x="250" y="202" textAnchor="middle" fill="#4b5552" fontSize="10">
                Lounge Sofa
              </text>
            </>
          )}
        </>
      ) : null}

      {(type === "twin" || type === "twin-balcony") && (
        <>
          {/* Two single beds with center privacy shelf */}
          <rect x="144" y="34" width="84" height="108" fill="#ffffff" stroke={accent} strokeWidth="2" rx="3" />
          <rect x="156" y="42" width="60" height="20" fill="#e8efef" stroke={accent} strokeWidth="1.2" rx="2" />
          <text x="186" y="102" textAnchor="middle" fill={stroke} fontSize="10" fontWeight="500">
            Bed A
          </text>

          <rect x="239" y="34" width="14" height="108" fill="#c9b48a" stroke={stroke} strokeWidth="1.2" />

          <rect x="264" y="34" width="84" height="108" fill="#ffffff" stroke={accent} strokeWidth="2" rx="3" />
          <rect x="276" y="42" width="60" height="20" fill="#e8efef" stroke={accent} strokeWidth="1.2" rx="2" />
          <text x="306" y="102" textAnchor="middle" fill={stroke} fontSize="10" fontWeight="500">
            Bed B
          </text>

          {/* Dual desks */}
          <rect x="194" y="188" width="84" height="42" fill="#efefea" stroke={stroke} strokeWidth="1.5" />
          <text x="236" y="213" textAnchor="middle" fill="#4b5552" fontSize="10">
            Desk A
          </text>
          <rect x="292" y="188" width="84" height="42" fill="#efefea" stroke={stroke} strokeWidth="1.5" />
          <text x="334" y="213" textAnchor="middle" fill="#4b5552" fontSize="10">
            Desk B
          </text>
        </>
      )}

      {type === "triple" && (
        <>
          {/* Three ground-level single beds, no bunks */}
          {[142, 226, 310].map((bx, idx) => (
            <g key={bx}>
              <rect x={bx} y="32" width="68" height="96" fill="#ffffff" stroke={accent} strokeWidth="1.8" rx="3" />
              <rect x={bx + 10} y="40" width="48" height="18" fill="#e8efef" stroke={accent} strokeWidth="1" rx="2" />
              <text x={bx + 34} y="92" textAnchor="middle" fill={stroke} fontSize="10" fontWeight="500">
                Bed {idx + 1}
              </text>
            </g>
          ))}
          <rect x="190" y="184" width="184" height="42" fill="#efefea" stroke={stroke} strokeWidth="1.5" />
          <text x="282" y="209" textAnchor="middle" fill="#4b5552" fontSize="10">
            Shared Wardrobe &amp; Study Wall
          </text>
        </>
      )}

      {/* Dimension badge text */}
      <text x="394" y="232" textAnchor="end" fill="#4b5552" fontSize="10" fontWeight="600">
        {areaSqFt} sq ft
      </text>
    </svg>
  );
}

export function NeighborhoodMap({ landmarks, selectedName, onSelect }) {
  return (
    <svg
      viewBox="0 0 640 380"
      width="100%"
      role="img"
      aria-label="Schematic map of Gachibowli and HITEC City showing distance from Radhe Krishna Coliving Space"
      style={{
        display: "block",
        background: "#f2f3ee",
        borderRadius: "8px",
        border: "1px solid #dcdcd2",
      }}
    >
      {/* Subtle city blocks */}
      <g fill="#e8eae2">
        <rect x="40" y="40" width="110" height="80" rx="6" />
        <rect x="180" y="34" width="130" height="72" rx="6" />
        <rect x="360" y="36" width="120" height="90" rx="6" />
        <rect x="510" y="44" width="95" height="100" rx="6" />
        <rect x="48" y="188" width="140" height="100" rx="6" />
        <rect x="230" y="202" width="110" height="94" rx="6" />
        <rect x="380" y="196" width="100" height="110" rx="6" />
        <rect x="510" y="204" width="96" height="112" rx="6" />
      </g>

      {/* Main Arterial Roads */}
      <g fill="none" stroke="#ffffff" strokeWidth="12" strokeLinecap="round">
        <path d="M0 165 Q180 155 340 168 T640 152" />
        <path d="M295 0 Q305 160 290 380" />
        <path d="M100 380 Q210 260 340 168 T590 60" />
        <path d="M465 0 Q458 190 475 380" />
      </g>
      <g fill="none" stroke="#d3d6ca" strokeWidth="1.5" strokeDasharray="5 5">
        <path d="M0 165 Q180 155 340 168 T640 152" />
        <path d="M295 0 Q305 160 290 380" />
      </g>

      {/* Subtle Road Labels */}
      <text x="120" y="159" fill="#6b746f" fontSize="10" fontWeight="500">
        Gachibowli Rd
      </text>
      <text x="480" y="148" fill="#6b746f" fontSize="10" fontWeight="500">
        HITEC Corridor
      </text>
      <text x="303" y="346" fill="#6b746f" fontSize="10" fontWeight="500">
        Outer Ring Link
      </text>

      {/* Concentric proximity rings around RK Coliving */}
      <circle cx="305" cy="176" r="68" fill="none" stroke="#0e4d54" strokeOpacity="0.18" strokeDasharray="4 4" />
      <circle cx="305" cy="176" r="142" fill="none" stroke="#0e4d54" strokeOpacity="0.12" strokeDasharray="4 4" />

      {/* Highlight route line to selected landmark */}
      {landmarks.map((lm) => {
        if (lm.name !== selectedName) return null;
        const lx = (lm.x / 100) * 640;
        const ly = (lm.y / 100) * 380;
        return (
          <line
            key={`line-${lm.name}`}
            x1="305"
            y1="176"
            x2={lx}
            y2={ly}
            stroke="#0e4d54"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
        );
      })}

      {/* Landmark Pins */}
      {landmarks.map((lm) => {
        const lx = (lm.x / 100) * 640;
        const ly = (lm.y / 100) * 380;
        const active = lm.name === selectedName;
        return (
          <g
            key={lm.name}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect?.(lm.name)}
          >
            <circle
              cx={lx}
              cy={ly}
              r={active ? 9 : 6}
              fill={active ? "#9c7a3c" : "#ffffff"}
              stroke={active ? "#161b1a" : "#0e4d54"}
              strokeWidth="2"
            />
            <rect
              x={lx - (lm.name.length > 18 ? 64 : 46)}
              y={ly - 29}
              width={lm.name.length > 18 ? 128 : 92}
              height="18"
              rx="4"
              fill={active ? "#161b1a" : "#ffffff"}
              fillOpacity={active ? "0.95" : "0.9"}
              stroke={active ? "#161b1a" : "#d0d2c8"}
              strokeWidth="1"
            />
            <text
              x={lx}
              y={ly - 16}
              textAnchor="middle"
              fill={active ? "#ffffff" : "#2d3533"}
              fontSize="9.5"
              fontWeight="600"
            >
              {lm.name.split(" (")[0]}
            </text>
          </g>
        );
      })}

      {/* Home Pin: Radhe Krishna Coliving Space */}
      <g>
        <circle cx="305" cy="176" r="14" fill="#0e4d54" fillOpacity="0.16" />
        <circle cx="305" cy="176" r="9" fill="#0e4d54" stroke="#ffffff" strokeWidth="2.5" />
        <rect x="233" y="191" width="144" height="22" rx="4" fill="#0e4d54" />
        <text x="305" y="205" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="600">
          Radhe Krishna Coliving
        </text>
      </g>
    </svg>
  );
}
