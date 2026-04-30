const steps = [
  "Have your game open already and on the latest version.",
  "Once the match is configured you will receive an invite in-game to join the lobby.",
  "Join the match and wait for the game to start.",
  "When eliminated return to the match room page to be ready to join the next map in the round.",
];

export function TournamentHowToJoin() {
  return (
    <section>
      <h2 className="text-base font-bold text-text-primary mb-3">How to Join a Match</h2>
      <ul className="flex flex-col gap-2">
        {steps.map((step, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
            <span className="text-brand-primary mt-0.5 shrink-0">•</span>
            {step}
          </li>
        ))}
      </ul>
    </section>
  );
}
