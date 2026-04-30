import Image from "next/image";
import { Highlight } from "@/data/home";

const imageMap: Record<"bgmi" | "cod", string> = {
  bgmi: "/highlights/bgmi.png",
  cod:  "/highlights/call_of_duty.png",
};

interface HighlightCardProps {
  highlight: Highlight;
}

export function HighlightCard({ highlight }: HighlightCardProps) {
  const { title, imageKey } = highlight;

  return (
    <div className="flex flex-col gap-2 shrink-0 w-60 lg:w-full">
      <div className="relative rounded-xl overflow-hidden aspect-video w-full">
        <Image
          src={imageMap[imageKey]}
          alt={title}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 288px, 256px"
        />
      </div>
      <span className="text-sm font-semibold text-text-primary">{title}</span>
    </div>
  );
}
