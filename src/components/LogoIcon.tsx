interface LogoIconProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
}

export default function LogoIcon({
  className = 'w-6 h-7',
  color = '#000000',
  strokeWidth = 14,
}: LogoIconProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 transition-transform duration-300 ${className}`}
      aria-label="The Knot Collective Wedding Rings Logo"
    >
      {/* Top Ring: Center (100, 75), R=48, with interlace pass on bottom right */}
      <path
        d="M 68 110 A 48 48 0 1 1 133 110 A 48 48 0 0 1 95 123"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Diamond Gemstone on Top-Right */}
      <path
        d="M 137 50 L 148 30 L 168 38 L 168 58 L 149 68 Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />

      {/* Bottom Ring: Center (100, 145), R=48, with interlace pass on upper left */}
      <path
        d="M 133 110 A 48 48 0 1 1 68 110 A 48 48 0 0 1 105 97"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
