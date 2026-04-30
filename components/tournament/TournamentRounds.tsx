const rounds = [
  { name: "Qualifiers (Round 1)", format: "Single Elimination", info: "Top 4 to next round", date: "3rd Aug, 10:00 pm" },
  { name: "Qualifiers (Round 2)", format: "Single Elimination", info: "Top 4 to next round", date: "3rd Aug, 10:00 pm" },
  { name: "Finals",               format: "Single Elimination", info: "Top 4 to next round", date: "3rd Aug, 10:00 pm" },
];

export function TournamentRounds() {
  return (
    <section>
      <h2 className="text-base font-bold text-text-primary mb-4">Rounds and Schedule</h2>
      <div className="flex flex-col">
        {rounds.map((r, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-border-subtle last:border-0">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-text-primary">{r.name}</span>
              <span className="text-xs text-text-secondary">{r.info}</span>
              <span className="text-xs text-text-secondary">{r.date}</span>
            </div>
            <span className="text-xs font-semibold text-white badge-elimination px-3 py-1 rounded-full shrink-0 ml-3">
              {r.format}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
