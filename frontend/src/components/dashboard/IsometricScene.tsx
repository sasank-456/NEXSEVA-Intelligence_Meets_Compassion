"use client";

import { useEffect, useRef, useState } from "react";

/* ═══════════════════════════════════════════════════════
   ISOMETRIC SCENE — Animated SVG illustration
   Shows a stylized isometric grid with relief operation
   buildings and pulsing activity nodes.
   Used by DashboardPanel as a visual accent.
   ═══════════════════════════════════════════════════════ */

interface Node {
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  label: string;
}

const NODES: Node[] = [
  { x: 60, y: 80, size: 18, color: "#FF6B2B", delay: 0, label: "HQ" },
  { x: 160, y: 50, size: 14, color: "#6366F1", delay: 200, label: "AI" },
  { x: 120, y: 140, size: 16, color: "#2DD4BF", delay: 400, label: "Aid" },
  { x: 220, y: 120, size: 12, color: "#F43F5E", delay: 600, label: "SOS" },
  { x: 40, y: 160, size: 10, color: "#FBBF24", delay: 800, label: "Vol" },
  { x: 200, y: 180, size: 13, color: "#FF6B2B", delay: 1000, label: "Fund" },
];

const CONNECTIONS = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [2, 5],
  [3, 5],
];

export default function IsometricScene() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="w-full h-full flex items-center justify-center"
      style={{ minHeight: 200 }}
    >
      <svg
        viewBox="0 0 280 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{
          maxWidth: 320,
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1)" : "scale(0.9)",
          transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        {/* Grid lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`gh-${i}`}
            x1={20}
            y1={40 + i * 36}
            x2={260}
            y2={40 + i * 36}
            stroke="var(--dash-border-light, #F3F4F6)"
            strokeWidth={0.5}
            opacity={0.6}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`gv-${i}`}
            x1={20 + i * 48}
            y1={40}
            x2={20 + i * 48}
            y2={220}
            stroke="var(--dash-border-light, #F3F4F6)"
            strokeWidth={0.5}
            opacity={0.6}
          />
        ))}

        {/* Connections */}
        {CONNECTIONS.map(([from, to], i) => (
          <line
            key={`conn-${i}`}
            x1={NODES[from].x}
            y1={NODES[from].y}
            x2={NODES[to].x}
            y2={NODES[to].y}
            stroke="var(--dash-border, #E5E7EB)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            opacity={visible ? 0.5 : 0}
            style={{
              transition: `opacity 0.6s ease ${i * 100 + 400}ms`,
            }}
          />
        ))}

        {/* Nodes */}
        {NODES.map((node, i) => (
          <g key={`node-${i}`}>
            {/* Pulse ring */}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size + 6}
              fill="none"
              stroke={node.color}
              strokeWidth={1.5}
              opacity={visible ? 0.2 : 0}
              style={{
                transition: `opacity 0.5s ease ${node.delay + 600}ms`,
                animation: visible
                  ? `isoPulse 2.5s ease-in-out ${node.delay}ms infinite`
                  : "none",
              }}
            />
            {/* Main circle */}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size}
              fill={node.color}
              opacity={visible ? 0.15 : 0}
              style={{
                transition: `opacity 0.5s ease ${node.delay + 200}ms`,
              }}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size * 0.6}
              fill={node.color}
              opacity={visible ? 1 : 0}
              style={{
                transition: `opacity 0.5s ease ${node.delay + 300}ms, transform 0.5s ease`,
              }}
            />
            {/* Label */}
            <text
              x={node.x}
              y={node.y + node.size + 14}
              textAnchor="middle"
              fill="var(--dash-text-muted, #9CA3AF)"
              fontSize={9}
              fontWeight={600}
              fontFamily="var(--font-sans)"
              opacity={visible ? 1 : 0}
              style={{
                transition: `opacity 0.5s ease ${node.delay + 500}ms`,
              }}
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Animated data packet */}
        {visible && (
          <circle r={3} fill="#FF6B2B" opacity={0.9}>
            <animateMotion
              dur="3s"
              repeatCount="indefinite"
              path={`M${NODES[0].x},${NODES[0].y} L${NODES[1].x},${NODES[1].y} L${NODES[3].x},${NODES[3].y} L${NODES[5].x},${NODES[5].y}`}
            />
          </circle>
        )}
      </svg>

      <style jsx>{`
        @keyframes isoPulse {
          0%, 100% { r: ${18 + 6}; opacity: 0.2; }
          50% { r: ${18 + 12}; opacity: 0.05; }
        }
      `}</style>
    </div>
  );
}
