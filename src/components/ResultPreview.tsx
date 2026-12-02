import { ScoreBar } from "./ui";

export function ResultPreview() {
  return (
    <div className="animate-fade">
      <div className="overflow-hidden rounded-feature border border-line bg-paper shadow-card">
        <div className="bg-ink px-5 py-5 text-paper sm:px-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-paper/70">
            Match 1 of 5
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-4">
            <p className="text-lg font-semibold tracking-tight">Data Analyst</p>
            <p className="text-[28px] font-semibold leading-none tabular-nums">
              82
              <span className="text-xs font-normal text-paper/70"> / 100</span>
            </p>
          </div>
          <p className="mt-1 text-xs text-paper/70">IT / Analytics · ₹4–12 LPA</p>
        </div>

        <div className="space-y-3 px-5 py-5 sm:px-6">
          <ScoreBar label="Interest match" points={27} max={30} />
          <ScoreBar label="Skill readiness" points={20} max={25} />
          <ScoreBar label="Goal + Specialization" points={22} max={25} />
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="rounded-full border border-positive/20 bg-positive/10 px-2.5 py-0.5 text-[11px] font-medium text-positive">
              Open now
            </span>
            <span className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-medium text-ink-mute">
              CSE
            </span>
            <span className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-medium text-ink-mute">
              3 gaps to close
            </span>
          </div>
        </div>

        <div className="border-t border-line bg-mist/60 px-5 py-3.5 sm:px-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink-mute">
            Month 1 · Confirm the direction
          </p>
          <p className="mt-1 text-xs leading-5 text-ink-soft">
            Read three real job descriptions and write down the one you want to test.
          </p>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] leading-5 text-ink-mute">
        Example layout using a real source role. The score is illustrative.
      </p>
    </div>
  );
}
