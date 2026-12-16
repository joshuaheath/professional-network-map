import { STARTER_CLUSTERS } from "@/lib/clusters";

type Node = { x: number; y: number; initials: string };
type Group = { cluster: number; label: string; lx: number; ly: number; nodes: Node[] };

const CENTER = { x: 300, y: 250 };

const GROUPS: Group[] = [
  {
    cluster: 0,
    label: "Software Development",
    lx: 40,
    ly: 52,
    nodes: [
      { x: 150, y: 110, initials: "AK" },
      { x: 226, y: 84, initials: "MR" },
      { x: 96, y: 168, initials: "JL" },
    ],
  },
  {
    cluster: 1,
    label: "Database",
    lx: 430,
    ly: 60,
    nodes: [
      { x: 420, y: 104, initials: "SP" },
      { x: 496, y: 142, initials: "DN" },
    ],
  },
  {
    cluster: 2,
    label: "Mobile Development",
    lx: 368,
    ly: 452,
    nodes: [
      { x: 470, y: 320, initials: "TO" },
      { x: 520, y: 386, initials: "EC" },
      { x: 430, y: 400, initials: "RB" },
    ],
  },
  {
    cluster: 3,
    label: "Mechanical Engineering",
    lx: 36,
    ly: 462,
    nodes: [
      { x: 120, y: 340, initials: "HG" },
      { x: 190, y: 408, initials: "LW" },
      { x: 84, y: 410, initials: "PV" },
    ],
  },
];

const FRIEND_LINKS: Array<[Node, Node]> = [
  [GROUPS[0]!.nodes[0]!, GROUPS[0]!.nodes[1]!],
  [GROUPS[0]!.nodes[1]!, GROUPS[1]!.nodes[0]!],
  [GROUPS[2]!.nodes[0]!, GROUPS[2]!.nodes[1]!],
  [GROUPS[3]!.nodes[0]!, GROUPS[3]!.nodes[1]!],
  [GROUPS[3]!.nodes[1]!, GROUPS[2]!.nodes[2]!],
];

export function NetworkIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 490"
      role="img"
      aria-label="Example network map: you in the centre, connected to contacts grouped into skill clusters"
      className={className}
    >
      <g stroke="var(--ink)" strokeWidth="1.4" opacity="0.85">
        {GROUPS.flatMap((g) =>
          g.nodes.map((n) => (
            <line key={`c-${n.initials}`} x1={CENTER.x} y1={CENTER.y} x2={n.x} y2={n.y} />
          )),
        )}
      </g>
      <g stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.55">
        {FRIEND_LINKS.map(([a, b]) => (
          <line key={`f-${a.initials}-${b.initials}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>

      {GROUPS.map((g) => {
        const color = STARTER_CLUSTERS[g.cluster]?.color ?? "#2563EB";
        return (
          <g key={g.label}>
            <text
              x={g.lx}
              y={g.ly}
              fontSize="19"
              fontWeight="600"
              fill="var(--ink)"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {g.label}
            </text>
            {g.nodes.map((n) => (
              <g key={n.initials}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="24"
                  fill={`color-mix(in oklab, ${color} 22%, white)`}
                  stroke="var(--ink)"
                  strokeWidth="1.6"
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="var(--ink)"
                >
                  {n.initials}
                </text>
              </g>
            ))}
          </g>
        );
      })}

      <circle
        cx={CENTER.x}
        cy={CENTER.y}
        r="42"
        fill="var(--primary)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <text
        x={CENTER.x}
        y={CENTER.y + 6}
        textAnchor="middle"
        fontSize="17"
        fontWeight="700"
        fill="var(--primary-foreground)"
      >
        You
      </text>
    </svg>
  );
}
