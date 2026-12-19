export function StringLights() {
  const bulbs = [
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#ec4899",
    "#eab308",
    "#ef4444",
    "#22c55e",
    "#f97316",
    "#38bdf8",
    "#a855f7",
    "#eab308",
    "#ef4444",
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#ec4899",
    "#22c55e",
  ];

  return (
    <div aria-hidden="true" className="relative w-full overflow-hidden py-2">
      <svg
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        className="h-8 w-full sm:h-10"
      >
        <path
          d="M0,8 Q150,28 300,10 T600,10 T900,10 T1200,10"
          fill="none"
          stroke="#475569"
          strokeWidth="2.5"
        />
        {bulbs.map((color, idx) => {
          const x = 35 + idx * 66;
          const y = idx % 2 === 0 ? 19 : 14;
          return (
            <g key={idx} style={{ color, animationDelay: `${(idx % 5) * 0.35}s` }} className="animate-bulb">
              <rect x={x - 3} y={y - 4} width="6" height="5" rx="1" fill="#334155" />
              <ellipse cx={x} cy={y + 7} rx="6" ry="8" fill={color} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

