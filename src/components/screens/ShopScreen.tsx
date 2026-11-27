import { useState } from "react"
import { Plus, ChevronRight } from "lucide-react"
import { RSG_PRODUCTS, type ProductCategory, type RsgProduct } from "@/data/rsgData"
import { cn } from "@/lib/utils"

interface ShopScreenProps {
  onSelectProduct: (product: RsgProduct) => void
  onAddToCart: (product: RsgProduct) => void
}

type FilterOption = "all" | ProductCategory

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bundles", label: "Studios" },
  { id: "monitors", label: "Monitors" },
]

export function ShopScreen({ onSelectProduct, onAddToCart }: ShopScreenProps) {
  const [filter, setFilter] = useState<FilterOption>("all")

  const filtered =
    filter === "all"
      ? RSG_PRODUCTS
      : RSG_PRODUCTS.filter((p) => p.category === filter)

  return (
    <div className="space-y-3.5 pb-2">
      <div>
        <h1 className="font-[Montserrat] text-lg font-extrabold tracking-tight text-[#162135]">
          Simulators & Monitors
        </h1>
        <p className="text-xs text-[#656B76]">
          Engineered for accurate swing tracking in any room.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="grid grid-cols-3 gap-1.5">
        {FILTERS.map((item) => {
          const active = filter === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full border px-2.5 py-1.5 text-center text-xs font-semibold transition-colors",
                active
                  ? "border-[#162135] bg-[#162135] text-white"
                  : "border-[#E5E5E5] bg-white text-[#656B76] hover:text-[#162135]"
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {/* Product List */}
      <div className="space-y-2.5">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="rounded-xl border border-[#E5E5E5] bg-white p-3.5 transition-colors hover:border-[#162135]/25"
          >
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#F0F0F0] bg-[#F8F8F8] focus:outline-none"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="min-w-0 flex-1 text-left focus:outline-none"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-semibold tracking-wider text-[#656B76] uppercase">
                      {product.category === "bundles"
                        ? "Studio"
                        : "Monitor"}
                    </span>
                    {product.tag && (
                      <span className="rounded bg-[#C93333]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#C93333]">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <span className="font-[Montserrat] text-xs font-bold text-[#518339] tabular-nums">
                    ${product.price.toLocaleString()}
                  </span>
                </div>

                <h2 className="mt-1 truncate font-[Montserrat] text-sm font-bold text-[#162135]">
                  {product.name}
                </h2>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#656B76]">
                  {product.subtitle}
                </p>
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#F0F0F0] pt-2.5">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="inline-flex items-center text-xs font-semibold text-[#162135] hover:text-[#C93333]"
              >
                Specs & Space
                <ChevronRight className="ml-0.5 h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onAddToCart(product)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#162135] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#C93333]"
              >
                <Plus className="h-3 w-3" />
                Add to Bag
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
