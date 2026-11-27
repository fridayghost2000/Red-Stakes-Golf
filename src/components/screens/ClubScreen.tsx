import { useState } from "react"
import { Activity, Trophy, Check, Play, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CLUB_TELEMETRY_PRESETS,
  CLUB_TOURNAMENTS,
  RSG_COURSES,
  RSG_PRODUCTS,
  type RsgProduct,
} from "@/data/rsgData"
import { cn } from "@/lib/utils"

interface ClubScreenProps {
  onAddToCart: (product: RsgProduct) => void
}

export function ClubScreen({ onAddToCart }: ClubScreenProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [shotCount, setShotCount] = useState(1)
  const [delta, setDelta] = useState(0)
  const [joinedIds, setJoinedIds] = useState<string[]>(["ctp-oregon"])

  const base = CLUB_TELEMETRY_PRESETS[selectedIndex]
  const carry = Math.round(base.carry + delta)
  const total = Math.round(base.total + delta)
  const ballSpeed = (base.ballSpeed + delta * 0.35).toFixed(1)
  const backSpin = Math.round(base.backSpin - delta * 18)

  const lifetimeProduct = RSG_PRODUCTS.find((p) => p.id === "rsg-club-lifetime")

  const handleHitDemoShot = () => {
    const variance = Math.round((Math.random() - 0.45) * 12)
    setDelta(variance)
    setShotCount((c) => c + 1)
  }

  const toggleJoin = (id: string) => {
    setJoinedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const peakY = Math.max(16, 72 - base.apexFt * 0.5)

  return (
    <div className="space-y-4 pb-2">
      <div>
        <h1 className="text-[18px] font-semibold tracking-tight text-[#171717]">
          RSG Club
        </h1>
        <p className="mt-0.5 text-[12px] text-[#525252]">
          Machine-vision telemetry, virtual courses, and online competition
        </p>
      </div>

      <Tabs defaultValue="telemetry" className="w-full">
        <TabsList className="grid h-9 w-full grid-cols-3 rounded-md bg-[#F4F4F5] p-1">
          <TabsTrigger value="telemetry" className="rounded text-[12px]">
            Telemetry
          </TabsTrigger>
          <TabsTrigger value="tournaments" className="rounded text-[12px]">
            Courses &amp; Play
          </TabsTrigger>
          <TabsTrigger value="membership" className="rounded text-[12px]">
            Membership
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: Live Shot Telemetry Bay */}
        <TabsContent value="telemetry" className="mt-3 space-y-3">
          <Card className="gap-0 rounded-md border-0 bg-[#19191B] py-0 text-[#EDEDED] ring-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[12px] text-[#A1A1A6]">
                  <Activity className="h-4 w-4 text-[#85858B]" strokeWidth={1.5} />
                  <span className="tabular-nums">Shot #{shotCount}</span>
                </div>
                <div className="flex gap-1">
                  {CLUB_TELEMETRY_PRESETS.map((item, idx) => (
                    <button
                      key={item.club}
                      type="button"
                      onClick={() => {
                        setSelectedIndex(idx)
                        setDelta(0)
                      }}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                        idx === selectedIndex
                          ? "bg-[#C93333] text-white"
                          : "bg-[#232325] text-[#A1A1A6] hover:text-white"
                      )}
                    >
                      {item.club}
                    </button>
                  ))}
                </div>
              </div>

              {/* Minimalist Flight Trajectory Plot */}
              <div className="mt-3 rounded-md border border-white/8 bg-[#141415] px-3 pt-3 pb-2">
                <div className="flex items-center justify-between text-[11px] text-[#85858B] tabular-nums">
                  <span>Apex {base.apexFt} ft</span>
                  <span>Carry {carry} yds</span>
                </div>
                <svg
                  viewBox="0 0 280 84"
                  className="mt-1 h-20 w-full overflow-visible"
                  aria-label="Shot trajectory arc"
                >
                  <line
                    x1="8"
                    y1="74"
                    x2="272"
                    y2="74"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                  <path
                    d={`M 12 74 Q 148 ${peakY} 248 74`}
                    fill="none"
                    stroke="#C93333"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 248 74 L 268 74"
                    fill="none"
                    stroke="#4CC38A"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <circle cx="12" cy="74" r="3" fill="#EDEDED" />
                  <circle cx="248" cy="74" r="3.5" fill="#C93333" />
                </svg>
              </div>

              {/* Telemetry Readout Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-md bg-[#232325] p-2.5">
                  <span className="text-[11px] text-[#85858B]">Carry</span>
                  <p className="mt-0.5 text-[18px] font-medium text-white tabular-nums">
                    {carry} yds
                  </p>
                </div>
                <div className="rounded-md bg-[#232325] p-2.5">
                  <span className="text-[11px] text-[#85858B]">Total</span>
                  <p className="mt-0.5 text-[18px] font-medium text-white tabular-nums">
                    {total} yds
                  </p>
                </div>
                <div className="rounded-md bg-[#232325] p-2.5">
                  <span className="text-[11px] text-[#85858B]">Ball speed</span>
                  <p className="mt-0.5 text-[14px] font-medium text-white tabular-nums">
                    {ballSpeed} mph
                  </p>
                </div>
                <div className="rounded-md bg-[#232325] p-2.5">
                  <span className="text-[11px] text-[#85858B]">Back spin</span>
                  <p className="mt-0.5 text-[14px] font-medium text-white tabular-nums">
                    {backSpin.toLocaleString()} rpm
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5 text-[12px] text-[#A1A1A6] tabular-nums">
                <span>Launch {base.launchAngle}°</span>
                <span>Path {base.clubPath}</span>
              </div>

              <Button
                onClick={handleHitDemoShot}
                className="mt-3 h-9 w-full rounded-md bg-[#EDEDED] text-[13px] font-medium text-[#171717] hover:bg-white"
              >
                <Play className="mr-1.5 h-4 w-4 text-[#171717]" strokeWidth={1.5} />
                Simulate next shot
              </Button>
            </CardContent>
          </Card>

          <Card className="gap-0 overflow-hidden rounded-md border border-black/8 bg-white py-0 ring-0">
            <div className="h-32 w-full overflow-hidden border-b border-black/8 bg-[#19191B]">
              <img
                src="/images/rsg-club-software.png"
                alt="RSG Club live course view"
                className="h-full w-full object-cover"
              />
            </div>
            <CardContent className="flex items-start gap-3 p-3.5">
              <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#525252]" strokeWidth={1.5} />
              <div>
                <h2 className="text-[13px] font-medium text-[#171717]">
                  RSG Club game engine
                </h2>
                <p className="mt-0.5 text-[12px] leading-relaxed text-[#525252]">
                  157-yard par 3s, real-time leaderboards, and dedicated driving
                  ranges powered by machine-vision ball flight.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: Courses & Connected Competition */}
        <TabsContent value="tournaments" className="mt-3 space-y-3">
          <Card className="gap-0 overflow-hidden rounded-md border border-black/8 bg-white py-0 ring-0">
            <div className="h-36 w-full overflow-hidden border-b border-black/8 bg-[#19191B]">
              <img
                src="/images/rsg-club-engine.png"
                alt="RSG Club Tournament Lobby"
                className="h-full w-full object-cover"
              />
            </div>
            <CardContent className="p-3">
              <p className="text-[12px] font-medium text-[#171717]">
                Featured courses
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {RSG_COURSES.map((course) => (
                  <Badge
                    key={course}
                    variant="secondary"
                    className="rounded-md text-[11px] font-normal text-[#525252]"
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2.5">
            {CLUB_TOURNAMENTS.map((event) => {
              const joined = joinedIds.includes(event.id)
              return (
                <Card
                  key={event.id}
                  className="rounded-md border border-black/8 bg-white py-0 ring-0"
                >
                  <CardContent className="p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <Trophy
                            className="h-4 w-4 text-[#525252]"
                            strokeWidth={1.5}
                          />
                          <h2 className="text-[13px] font-medium text-[#171717]">
                            {event.title}
                          </h2>
                        </div>
                        <p className="mt-1 text-[12px] text-[#525252]">
                          {event.course} · {event.format}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="shrink-0 rounded-md text-[11px] font-normal text-[#525252] tabular-nums"
                      >
                        {event.endsIn}
                      </Badge>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-black/8 pt-2.5 text-[12px]">
                      <span className="text-[#737373] tabular-nums">
                        Lead: {event.leaderScore} · {event.players} players
                      </span>
                      <Button
                        size="sm"
                        variant={joined ? "outline" : "default"}
                        onClick={() => toggleJoin(event.id)}
                        className={cn(
                          "h-7 rounded-md px-2.5 text-[12px] font-medium",
                          joined
                            ? "border-black/8 text-[#16A34A]"
                            : "bg-[#171717] text-white hover:bg-[#B82929]"
                        )}
                      >
                        {joined ? "Entered" : "Join event"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* TAB 3: Core vs Lifetime Membership */}
        <TabsContent value="membership" className="mt-3 space-y-3">
          <Card className="rounded-md border border-black/8 bg-white py-0 ring-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[14px] font-medium text-[#171717]">
                  RSG Club Core
                </h2>
                <Badge variant="secondary" className="rounded-md text-[11px]">
                  Included free
                </Badge>
              </div>
              <p className="mt-1 text-[12px] text-[#525252]">
                Included with every RSG simulator and launch monitor.
              </p>
              <div className="mt-3 space-y-1.5 text-[12px] text-[#525252]">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#737373]" strokeWidth={1.5} />
                  <span>Curated courses and practice ranges</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#737373]" strokeWidth={1.5} />
                  <span>Select events and live scoring</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden rounded-md border border-black/8 bg-[#19191B] py-0 text-[#EDEDED] ring-0">
            <div className="h-32 w-full overflow-hidden border-b border-white/8 bg-white">
              <img
                src="/images/club-lifetime.png"
                alt="RSG Club Lifetime Membership Card"
                className="h-full w-full object-contain p-2"
              />
            </div>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[14px] font-medium text-white">
                  RSG Club Lifetime
                </h2>
                <span className="text-[15px] font-medium text-white tabular-nums">
                  $750
                </span>
              </div>
              <p className="mt-1 text-[12px] text-[#A1A1A6]">
                Full course catalog, unlimited tournaments, and zero renewals.
              </p>
              <div className="mt-3 space-y-1.5 text-[12px] text-[#A1A1A6]">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#85858B]" strokeWidth={1.5} />
                  <span>All 8+ courses &amp; ongoing additions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#85858B]" strokeWidth={1.5} />
                  <span>Wager matches, leagues &amp; charity events</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#85858B]" strokeWidth={1.5} />
                  <span>Included free in Club Edition studios</span>
                </div>
              </div>
              {lifetimeProduct && (
                <Button
                  onClick={() => onAddToCart(lifetimeProduct)}
                  className="mt-4 h-9 w-full rounded-md bg-[#C93333] text-[13px] font-medium text-white hover:bg-[#B82929]"
                >
                  Add lifetime pass to cart
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
