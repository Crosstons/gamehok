import { SVGAttributes } from "react";

type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

interface IconProps extends SVGAttributes<SVGSVGElement> {
  size?: IconSize;
}

const sizeMap: Record<IconSize, number> = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

function Icon({ size = "md", width, height, children, ...props }: IconProps) {
  const px = sizeMap[size];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width ?? px}
      height={height ?? px}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export { Icon };
export type { IconProps, IconSize };
