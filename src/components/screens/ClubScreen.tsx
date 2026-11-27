import { useState } from "react"
import { Globe, Trophy, Gauge } from "lucide-react"
import { CLUB_TELEMETRY_PRESETS } from "@/data/rsgData"
import { cn } from "@/lib/utils"

export function ClubScreen() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const preset = CLUB_TELEMETRY_PRESETS[selectedIndex]

  return (
    <div className="space-y-4 pb-2">
      <div>
        <span className="text-[10px] font-semibold tracking-widest text-[#C93333] uppercase">
          One Incredible Platform
        </span>
        <h1 className="mt-0.5 font-[Montserrat] text-lg font-extrabold tracking-tight text-[#162135]">
          RSG Club & Telemetry
        </h1>
        <p className="text-xs text-[#656B76]">
          Instant ball and club feedback paired with online competitive play.
        </p>
      </div>

      {/* Live Shot Telemetry Preview */}
      <section className="rounded-xl bg-[#162135] p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white/80">
            <Gauge className="h-3.5 w-3.5 text-[#C93333]" />
            <span>Shot Telemetry Preview</span>
          </div>
          <div className="flex gap-1">
            {CLUB_TELEMETRY_PRESETS.map((item, idx) => (
              <button
                key={item.club}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "rounded-md px-2 py-1 text-[10px] font-semibold transition-colors",
                  idx === selectedIndex
                    ? "bg-[#C93333] text-white"
                    : "bg-white/10 text-white/70 hover:text-white"
                )}
              >
                {item.club}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg bg-white/8 p-2.5">
            <span className="text-[10px] text-white/60 uppercase">Carry</span>
            <p className="mt-0.5 font-[Montserrat] text-lg font-bold tabular-nums">
              {preset.carry}
            </p>
          </div>
          <div className="rounded-lg bg-white/8 p-2.5">
            <span className="text-[10px] text-white/60 uppercase">Total</span>
            <p className="mt-0.5 font-[Montserrat] text-lg font-bold tabular-nums">
              {preset.total}
            </p>
          </div>
          <div className="rounded-lg bg-white/8 p-2.5">
            <span className="text-[10px] text-white/60 uppercase">
              Ball Speed
            </span>
            <p className="mt-0.5 font-[Montserrat] text-sm font-bold tabular-nums">
              {preset.ballSpeed}
            </p>
          </div>
          <div className="rounded-lg bg-white/8 p-2.5">
            <span className="text-[10px] text-white/60 uppercase">
              Back Spin
            </span>
            <p className="mt-0.5 font-[Montserrat] text-sm font-bold tabular-nums">
              {preset.backSpin}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-white/75 tabular-nums">
          <span>Launch: {preset.launchAngle}</span>
          <span>Path: {preset.clubPath}</span>
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="space-y-2.5">
        <div className="flex items-start gap-3 rounded-xl border border-[#E5E5E5] bg-white p-3.5">
          <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#C93333]" />
          <div>
            <h2 className="font-[Montserrat] text-xs font-bold text-[#162135]">
              Play Beyond Your Space
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#656B76]">
              Tee off on virtual courses year-round, rain or shine, with real
              clubs or practice foam balls.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-[#E5E5E5] bg-white p-3.5">
          <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-[#518339]" />
          <div>
            <h2 className="font-[Montserrat] text-xs font-bold text-[#162135]">
              Online Competitive Play
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#656B76]">
              Join RSG Club leaderboards, weekly closest-to-the-pin challenges,
              and head-to-head rounds.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
