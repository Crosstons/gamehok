import Image from "next/image";

const stats = [
  { icon: "/posts.svg", label: "Posts" },
  { icon: "/followers.svg", label: "Followers" },
  { icon: "/likes.svg", label: "Likes" },
];

export function SocialStarBanner() {
  return (
    <div className="relative overflow-hidden rounded-md gradient-social-star px-4 py-5 flex flex-row items-center justify-between gap-3 lg:flex-row-reverse lg:px-6 lg:py-6">

      {/* Star asset — left on mobile, right on desktop */}
      <div className="shrink-0">
        <Image
          src="/star.png"
          alt="Social Star"
          width={140}
          height={140}
          className="drop-shadow-lg w-24 h-24 lg:w-36 lg:h-36"
        />
      </div>

      {/* Text + icons */}
      <div className="flex flex-col gap-3 min-w-0">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold text-text-primary leading-tight lg:text-2xl">
            Be the Gamehok&apos;s{" "}
            <span className="text-status-gold">Social Star</span>
          </h2>
          <p className="text-xs text-text-primary/80 lg:text-sm">
            Earn rewards by levelling up your social game
          </p>
        </div>

        <div className="flex items-center gap-5 lg:gap-8">
          {stats.map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <Image src={icon} alt={label} width={36} height={36} className="lg:w-12 lg:h-12" />
              <span className="text-[10px] font-medium text-text-primary lg:text-xs">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
