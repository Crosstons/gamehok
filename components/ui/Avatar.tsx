import Image from "next/image";
import { HTMLAttributes } from "react";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  size?: AvatarSize;
  fallback?: string;
}

const sizeMap: Record<AvatarSize, { px: number; className: string }> = {
  xs: { px: 24, className: "size-6 text-xs" },
  sm: { px: 32, className: "size-8 text-sm" },
  md: { px: 40, className: "size-10 text-sm" },
  lg: { px: 48, className: "size-12 text-base" },
  xl: { px: 64, className: "size-16 text-lg" },
};

function Avatar({ src, alt = "", size = "md", fallback, className = "", ...props }: AvatarProps) {
  const { px, className: sizeClass } = sizeMap[size];

  return (
    <div
      className={[
        "relative inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden bg-avatar-bg",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {src ? (
        <Image src={src} alt={alt} width={px} height={px} className="object-cover w-full h-full" />
      ) : (
        <span className="font-semibold text-bg-base select-none">
          {fallback ? fallback.charAt(0).toUpperCase() : "?"}
        </span>
      )}
    </div>
  );
}

export { Avatar };
export type { AvatarProps, AvatarSize };
