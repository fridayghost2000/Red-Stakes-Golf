import { useState } from "react"
import { ArrowRight, Ruler, ShieldCheck, Flag, Wifi, Plus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RSG_PRODUCTS, RSG_PROMO, type RsgProduct } from "@/data/rsgData"
import type { TabId } from "@/components/shell/MobileAppShell"
import type { ShopFilterOption } from "@/components/screens/ShopScreen"
import { cn } from "@/lib/utils"

interface HomeScreenProps {
  onNavigate: (tab: TabId) => void
  onBrowseCategory: (category: ShopFilterOption) => void
  onSelectProduct: (product: RsgProduct) => void
  onAddToCart: (product: RsgProduct) => void
}

const HOME_CATEGORIES: { id: ShopFilterOption; label: string }[] = [
  { id: "bundles", label: "Studios" },
  { id: "monitors", label: "Monitors" },
  { id: "enclosures", label: "Enclosures" },
  { id: "gear", label: "Gear & Club" },
]

export function HomeScreen({
  onNavigate,
  onBrowseCategory,
  onSelectProduct,
  onAddToCart,
}: HomeScreenProps) {
  const [addedId, setAddedId] = useState<string | null>(null)
  const featuredPair = [RSG_PRODUCTS[0], RSG_PRODUCTS[6]]

  const handleQuickAdd = (product: RsgProduct) => {
    onAddToCart(product)
    setAddedId(product.id)
    setTimeout(() => {
      setAddedId((cur) => (cur === product.id ? null : cur))
    }, 900)
  }

  return (
    <div className="space-y-4 pb-2">
      {/* Active Storefront Promo */}
      <button
        type="button"
        onClick={() => onBrowseCategory("all")}
        className="flex w-full items-center justify-between rounded-md border border-black/8 bg-white px-3 py-2 text-left transition-colors hover:bg-[#F4F4F5]"
      >
        <div className="flex items-center gap-2 text-[12px] text-[#525252]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B82929]" />
          <span>{RSG_PROMO.label}</span>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-[#737373]" strokeWidth={1.5} />
      </button>

      {/* Hero Card with Real RSG Studio Photo */}
      <Card className="gap-0 overflow-hidden rounded-md border border-black/8 bg-white py-0 ring-0">
        <div className="relative h-44 w-full overflow-hidden border-b border-black/8 bg-white">
          <img
            src="/images/hero-studio.png"
            alt="Red Stakes Golf Pro Simulator Studio"
            className="h-full w-full object-contain p-1"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex items-center justify-between text-[11px] text-[#737373]">
            <span>Built in Michigan, USA</span>
            <span>365-day money-back</span>
          </div>

          <h1 className="mt-1.5 text-[20px] leading-tight font-semibold tracking-tight text-[#171717]">
            Build your golf space
          </h1>
          <p className="mt-1 text-[13px] leading-relaxed text-[#525252]">
            Machine-vision launch monitors, turn-key studios ready in 30 days,
            and RSG Club online competition.
          </p>

          <div className="mt-4 flex gap-2">
            <Button
              onClick={() => onBrowseCategory("all")}
              className="h-10 flex-1 rounded-md bg-[#B82929] text-[13px] font-medium text-white hover:bg-[#991F1F]"
            >
              Shop simulators
              <ArrowRight className="ml-1.5 h-4 w-4" strokeWidth={1.5} />
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigate("space")}
              className="h-10 rounded-md border-black/8 bg-[#F4F4F5] px-3 text-[13px] font-medium text-[#171717] hover:bg-white"
            >
              <Ruler className="mr-1.5 h-4 w-4 text-[#525252]" strokeWidth={1.5} />
              Room fit
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Shop by Category Row */}
      <div className="grid grid-cols-4 gap-1.5">
        {HOME_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onBrowseCategory(cat.id)}
            className="rounded-md border border-black/8 bg-white py-2 text-center text-[11px] font-medium text-[#171717] transition-colors hover:border-black/20 hover:bg-[#F4F4F5]"
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 2-in-1 Popular Picks Grid: Image + Name + Price + Add */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-medium text-[#171717]">
            Popular systems
          </h2>
          <button
            type="button"
            onClick={() => onBrowseCategory("all")}
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#525252] hover:text-[#171717]"
          >
            <span>All 18 items</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {featuredPair.map((product) => {
            const isAdded = addedId === product.id
            return (
              <Card
                key={product.id}
                className="flex flex-col gap-0 overflow-hidden rounded-md border border-black/8 bg-white py-0 ring-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-square w-full overflow-hidden border-b border-black/8 bg-white p-2 focus:outline-none"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </button>
                <CardContent className="flex flex-1 flex-col justify-between p-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left focus:outline-none"
                  >
                    <p className="line-clamp-2 min-h-[2.1rem] text-[12px] leading-[1.35] font-medium text-[#171717]">
                      {product.name}
                    </p>
                  </button>
                  <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-black/8 pt-2">
                    <span className="text-[13px] font-semibold text-[#171717] tabular-nums">
                      ${product.price.toLocaleString()}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => handleQuickAdd(product)}
                      className={cn(
                        "h-7 rounded px-2 text-[11px] font-medium text-white",
                        isAdded
                          ? "bg-[#16A34A] hover:bg-[#16A34A]"
                          : "bg-[#171717] hover:bg-[#B82929]"
                      )}
                    >
                      {isAdded ? (
                        <>
                          <Check className="mr-0.5 h-3.5 w-3.5" strokeWidth={1.5} />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="mr-0.5 h-3.5 w-3.5" strokeWidth={1.5} />
                          Add
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Companion Hardware Status */}
      <button
        type="button"
        onClick={() => onNavigate("club")}
        className="flex w-full items-center justify-between rounded-md border border-black/8 bg-white p-3.5 text-left transition-colors hover:bg-[#F4F4F5]/60"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F4F4F5]">
            <Wifi className="h-4 w-4 text-[#525252]" strokeWidth={1.5} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-[#171717]">
                RSG Pro Monitor
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] text-[#16A34A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                Demo ready
              </span>
            </div>
            <p className="text-[12px] text-[#737373]">
              Open live telemetry &amp; RSG Club tournaments
            </p>
          </div>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-[#737373]" strokeWidth={1.5} />
      </button>

      {/* Quick Capabilities */}
      <section className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate("club")}
          className="flex flex-col items-start rounded-md border border-black/8 bg-white p-3.5 text-left transition-colors hover:bg-[#F4F4F5]/60"
        >
          <Flag className="h-4 w-4 text-[#525252]" strokeWidth={1.5} />
          <span className="mt-2 text-[13px] font-medium text-[#171717]">
            RSG Club
          </span>
          <span className="mt-0.5 text-[12px] text-[#737373]">
            Courses &amp; leaderboards
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("space")}
          className="flex flex-col items-start rounded-md border border-black/8 bg-white p-3.5 text-left transition-colors hover:bg-[#F4F4F5]/60"
        >
          <ShieldCheck className="h-4 w-4 text-[#525252]" strokeWidth={1.5} />
          <span className="mt-2 text-[13px] font-medium text-[#171717]">
            Service save 15%
          </span>
          <span className="mt-0.5 text-[12px] text-[#737373]">
            Military, medical, teachers
          </span>
        </button>
      </section>
    </div>
  )
}
