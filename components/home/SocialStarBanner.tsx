import Image from "next/image";

const stats = [
  { icon: "/posts.svg", label: "Posts" },
  { icon: "/followers.svg", label: "Followers" },
  { icon: "/likes.svg", label: "Likes" },
];

export function SocialStarBanner() {
  return (
    <div className="relative overflow-hidden rounded-md gradient-social-star p-5 flex flex-row items-center justify-between gap-4 min-h-35 lg:flex-row-reverse">

      {/* Star asset — left on mobile, right on desktop */}
      <div className="shrink-0">
        <Image src="/star.png" alt="Social Star" width={140} height={140} className="drop-shadow-lg" />
      </div>

      {/* Text + icons — right on mobile, left on desktop */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-text-primary leading-tight">
            Be the Gamehok&apos;s{" "}
            <span className="text-status-gold">Social Star</span>
          </h2>
          <p className="text-sm text-text-primary/80">
            Earn rewards by levelling up your social game
          </p>
        </div>

        <div className="flex items-center gap-8">
          {stats.map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <Image src={icon} alt={label} width={48} height={48} />
              <span className="text-xs font-medium text-text-primary">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
