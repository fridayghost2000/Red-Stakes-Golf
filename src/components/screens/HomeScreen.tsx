import { ArrowRight, CheckCircle2, Ruler, ShieldCheck, Flag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RSG_PRODUCTS, type RsgProduct } from "@/data/rsgData"
import type { TabId } from "@/components/shell/MobileAppShell"

interface HomeScreenProps {
  onNavigate: (tab: TabId) => void
  onSelectProduct: (product: RsgProduct) => void
}

export function HomeScreen({ onNavigate, onSelectProduct }: HomeScreenProps) {
  const flagship = RSG_PRODUCTS[0]

  return (
    <div className="space-y-4 pb-2">
      {/* Minimalist Hero Card */}
      <section className="rounded-xl border border-[#E5E5E5] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#C93333] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C93333]" />
            Made in USA
          </span>
          <span className="text-[11px] font-medium text-[#656B76]">
            365-Day Guarantee
          </span>
        </div>

        <h1 className="font-[Montserrat] text-[22px] leading-tight font-extrabold tracking-tight text-[#162135]">
          Build Your Golf Space.
        </h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#656B76]">
          Play anywhere, anytime with American-made indoor golf simulators built
          for every club in your bag.
        </p>

        <div className="mt-4 flex gap-2">
          <Button
            onClick={() => onNavigate("shop")}
            className="h-9 flex-1 rounded-lg bg-[#C93333] text-xs font-semibold text-white hover:bg-[#A00000]"
          >
            Shop Simulators
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate("space")}
            className="h-9 rounded-lg border-[#E5E5E5] bg-white px-3 text-xs font-semibold text-[#162135] hover:bg-[#F8F8F8]"
          >
            <Ruler className="mr-1.5 h-3.5 w-3.5 text-[#656B76]" />
            Space Fit
          </Button>
        </div>
      </section>

      {/* Featured Hardware Card */}
      <section className="rounded-xl bg-[#1F1F1F] p-4 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] font-semibold tracking-widest text-[#E5E5E5]/70 uppercase">
              Featured System
            </span>
            <h2 className="mt-0.5 font-[Montserrat] text-base font-bold tracking-tight">
              {flagship.name}
            </h2>
            <p className="mt-1 text-xs text-white/70">{flagship.subtitle}</p>
          </div>
          <span className="shrink-0 rounded-md bg-white/10 px-2 py-1 font-[Montserrat] text-xs font-bold text-white tabular-nums">
            ${flagship.price.toLocaleString()}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3 text-[11px] text-white/80">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#518339]" />
            <span>Turn-Key Studio</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#518339]" />
            <span>RSG Club Online</span>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={() => onSelectProduct(flagship)}
          className="mt-3.5 h-8 w-full rounded-lg bg-white text-xs font-semibold text-[#162135] hover:bg-white/90"
        >
          View Specifications
        </Button>
      </section>

      {/* Quick Actions Grid */}
      <section className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate("club")}
          className="flex flex-col items-start rounded-xl border border-[#E5E5E5] bg-white p-3.5 text-left transition-colors hover:border-[#162135]/30"
        >
          <Flag className="h-4 w-4 text-[#C93333]" />
          <span className="mt-2 font-[Montserrat] text-xs font-bold text-[#162135]">
            RSG Club
          </span>
          <span className="mt-0.5 text-[11px] text-[#656B76]">
            Telemetry & online play
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("space")}
          className="flex flex-col items-start rounded-xl border border-[#E5E5E5] bg-white p-3.5 text-left transition-colors hover:border-[#162135]/30"
        >
          <ShieldCheck className="h-4 w-4 text-[#518339]" />
          <span className="mt-2 font-[Montserrat] text-xs font-bold text-[#162135]">
            365-Day Trial
          </span>
          <span className="mt-0.5 text-[11px] text-[#656B76]">
            Risk-free home setup
          </span>
        </button>
      </section>
    </div>
  )
}
