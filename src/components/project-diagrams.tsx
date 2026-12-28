import type { ReactNode } from "react";
import type { Project } from "@/content/site";

/*
  Small line diagrams, one per project, drawn with the site's own tokens.
  They replace screenshots (these are repos, not live products) and each one
  explains the core idea of the project it belongs to. Each also reacts to
  the card being hovered.
*/

const label = {
  fontSize: 11,
  fontFamily: "var(--font-geist-mono)",
} as const;

const ink = "var(--color-ink)";
const inkSoft = "var(--color-ink-soft)";
const lineStrong = "var(--color-line-strong)";
const accent = "var(--color-accent)";

function Frame({
  label: text,
  viewBox = "0 0 400 200",
  children,
}: {
  label: string;
  viewBox?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={text}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

function CipherDiagram() {
  const line = { stroke: inkSoft, strokeWidth: 2, strokeLinecap: "round" } as const;
  return (
    <Frame label="Diagram: plaintext messages pass through nacl.box and leave as ciphertext">
      <text x="24" y="36" {...label} className="fill-muted">
        plaintext
      </text>
      <text x="272" y="36" {...label} className="fill-muted">
        ciphertext
      </text>
      <text x="200" y="186" textAnchor="middle" {...label} className="fill-muted">
        nacl.box · X25519 + XSalsa20-Poly1305
      </text>
      <g {...line} className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">
        <line x1="24" y1="64" x2="128" y2="64" />
        <line x1="24" y1="88" x2="112" y2="88" />
        <line x1="24" y1="112" x2="124" y2="112" />
        <line x1="24" y1="136" x2="92" y2="136" />
      </g>
      <path d="M138 100h12m-5-5 5 5-5 5" {...line} />
      <rect x="166" y="50" width="68" height="100" rx="8" fill="none" stroke={ink} strokeWidth="1.5" />
      <g stroke={accent} strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* The shackle lifts as a message passes through. */}
        <path
          d="M191 94v-8a9 9 0 0 1 18 0v8"
          className="transition-transform duration-200 ease-out group-hover:-translate-y-1.5"
        />
        <rect x="184" y="94" width="32" height="24" rx="4" />
        <path d="M200 104v6" />
      </g>
      <path d="M250 100h12m-5-5 5 5-5 5" {...line} />
      <g
        stroke={inkSoft}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 6"
        className="transition-transform duration-200 ease-out group-hover:translate-x-1.5"
      >
        <line x1="272" y1="64" x2="376" y2="64" />
        <line x1="272" y1="88" x2="364" y2="88" />
        <line x1="272" y1="112" x2="376" y2="112" />
        <line x1="272" y1="136" x2="340" y2="136" />
      </g>
    </Frame>
  );
}

const clusters = [
  {
    cx: 104,
    cy: 96,
    r: 50,
    pts: [
      [-30, -14],
      [-12, -30],
      [8, -22],
      [28, -8],
      [-38, 10],
      [-6, 4],
      [16, 14],
      [36, 22],
      [-14, 30],
    ],
  },
  {
    cx: 240,
    cy: 60,
    r: 36,
    pts: [
      [-18, -10],
      [4, -18],
      [20, -2],
      [-4, 6],
      [14, 16],
      [-22, 12],
    ],
  },
  {
    cx: 320,
    cy: 134,
    r: 42,
    pts: [
      [-24, -8],
      [0, -20],
      [22, -6],
      [-10, 10],
      [12, 18],
      [30, 14],
      [-28, 16],
    ],
  },
];

function ClustersDiagram() {
  return (
    <Frame label="Diagram: documents grouped into three topic clusters, each with a centroid">
      <text x="200" y="186" textAnchor="middle" {...label} className="fill-muted">
        TF-IDF vectors → K-Means clusters
      </text>
      {clusters.map((c) => (
        <g key={c.cx}>
          <circle cx={c.cx} cy={c.cy} r={c.r} fill="none" stroke={lineStrong} strokeDasharray="3 5" />
          {c.pts.map(([dx, dy], i) => (
            <circle key={i} cx={c.cx + dx} cy={c.cy + dy} r="3.5" fill={inkSoft} />
          ))}
          <path
            d={`M${c.cx - 9} ${c.cy}h18M${c.cx} ${c.cy - 9}v18`}
            stroke={accent}
            strokeWidth="1"
          />
          <circle cx={c.cx} cy={c.cy} r="4.5" fill={accent} />
        </g>
      ))}
    </Frame>
  );
}

/** `compact` crops to the layout itself and drops the caption, for small cells. */
function TilesDiagram({ compact = false }: { compact?: boolean }) {
  const rect = { fill: "var(--color-surface)", stroke: lineStrong } as const;
  const bar = { stroke: inkSoft, strokeWidth: 2, strokeLinecap: "round" } as const;
  const focus = { fill: "none", stroke: accent, strokeWidth: 1.75 } as const;
  return (
    <Frame
      label="Diagram: a tiling window manager layout with one focused tile"
      viewBox={compact ? "18 14 364 162" : "0 0 400 200"}
    >
      <text x="200" y="192" textAnchor="middle" {...label} className="fill-muted">
        {compact ? "" : "SUPER + arrows focus · SHIFT moves · ALT resizes"}
      </text>
      <rect x="24" y="20" width="352" height="150" {...rect} />
      <rect x="24" y="20" width="208" height="150" {...rect} />
      <rect x="232" y="20" width="144" height="84" {...rect} />
      <rect x="232" y="104" width="144" height="66" {...rect} />
      {/* Focus moves to the large tile on hover, like Super + an arrow. */}
      <rect
        x="232"
        y="104"
        width="144"
        height="66"
        {...focus}
        className="transition-opacity duration-200 group-hover:opacity-0"
      />
      <rect
        x="24"
        y="20"
        width="208"
        height="150"
        {...focus}
        className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <line x1="36" y1="38" x2="88" y2="38" {...bar} />
      <line x1="244" y1="38" x2="286" y2="38" {...bar} />
      <line x1="244" y1="122" x2="292" y2="122" {...bar} />
    </Frame>
  );
}

export function ProjectDiagram({ kind, compact = false }: { kind: Project["diagram"]; compact?: boolean }) {
  switch (kind) {
    case "cipher":
      return <CipherDiagram />;
    case "clusters":
      return <ClustersDiagram />;
    case "tiles":
      return <TilesDiagram compact={compact} />;
  }
}
