import { HTMLAttributes } from "react";

interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
}

function Divider({ orientation = "horizontal", className = "", ...props }: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        className={["w-px self-stretch bg-border-subtle shrink-0", className].join(" ")}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <hr
      className={["border-0 h-px w-full bg-border-subtle", className].join(" ")}
      {...props}
    />
  );
}

export { Divider };
export type { DividerProps };
