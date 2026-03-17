import React from "react";

interface VMarkProps {
  size?: number;
  className?: string;
}

export default function VMark({ size = 48, className = "" }: VMarkProps) {
  const scale = size / 48;
  const h = Math.round(52 * scale);

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 48 52"
      fill="none"
      className={className}
      aria-label="Vesta Protocol mark"
    >
      <polygon points="2,4  12,4  26,48  16,48" fill="#C4975A" />
      <polygon points="36,4  46,4  32,48  22,48" fill="#C4975A" />
      <rect x="0"  y="2" width="14" height="2" fill="#C4975A" />
      <rect x="34" y="2" width="14" height="2" fill="#C4975A" />
    </svg>
  );
}
