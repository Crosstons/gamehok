import Image from "next/image";

export function BouncyBirdBanner() {
  return (
    <div className="lg:hidden rounded-2xl p-0.5 bouncy-bird-outer">
      <div className="rounded-2xl p-0.5 bouncy-bird-inner">
        <div className="relative rounded-2xl overflow-hidden flex items-center justify-between px-5 py-4 min-h-28 bouncy-bird-card">

          {/* Background scene */}
          <Image
            src="/flappy/background.jpg"
            alt=""
            fill
            className="object-cover object-center opacity-40 mix-blend-overlay"
            sizes="100vw"
            aria-hidden
          />

          {/* Left: copy */}
          <div className="relative z-10 flex flex-col gap-1">
            <p className="text-sm font-bold text-[#1a1a2e]">Introducing</p>
            <p className="text-2xl leading-tight bouncy-bird-title">BOUNCY BIRD</p>
            <p className="text-sm font-semibold bouncy-bird-sub">A game for everyone</p>
            <p className="text-sm font-bold text-[#1a1a2e] mt-1">Play daily, win weekly 🪙</p>
          </div>

          {/* Right: bird + Play button stacked */}
          <div className="relative z-10 flex flex-col items-center gap-2 shrink-0">
            <div className="relative w-36 h-24">
              <Image
                src="/flappy/bird.png"
                alt="Bouncy Bird"
                fill
                className="object-contain"
                sizes="144px"
              />
            </div>

            <button
              type="button"
              className="px-8 py-1.5 rounded-full text-white text-base bouncy-bird-btn"
            >
              Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
