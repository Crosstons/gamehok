import { TeamSizeIcon, TournamentStartsIcon, CheckInIcon, FormatIcon } from "./TournamentIcons";

const details = [
  { Icon: TeamSizeIcon,        label: "TEAM SIZE",         value: "Solo"                          },
  { Icon: TournamentStartsIcon, label: "TOURNAMENT STARTS", value: "24th April at 01:00 PM"        },
  { Icon: FormatIcon,          label: "FORMAT",             value: "Single Elimination"            },
  { Icon: CheckInIcon,         label: "CHECK-IN",           value: "10 mins before the match starts" },
];

export function TournamentDetails() {
  return (
    <section>
      <h2 className="text-base font-bold text-text-primary mb-4">Details</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {details.map(({ Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3">
            <div className="shrink-0 size-8 flex items-center justify-center">
              <Icon />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest">
                {label}
              </span>
              <span className="text-sm font-semibold text-text-primary">{value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
