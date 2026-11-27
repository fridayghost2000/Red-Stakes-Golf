import { useState } from "react"
import { Plus, Check, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RSG_PRODUCTS, type ProductCategory, type RsgProduct } from "@/data/rsgData"
import { cn } from "@/lib/utils"

export type ShopFilterOption = "all" | ProductCategory

interface ShopScreenProps {
  category: ShopFilterOption
  onCategoryChange: (category: ShopFilterOption) => void
  onSelectProduct: (product: RsgProduct) => void
  onAddToCart: (product: RsgProduct) => void
}

export function ShopScreen({
  category,
  onCategoryChange,
  onSelectProduct,
  onAddToCart,
}: ShopScreenProps) {
  const [query, setQuery] = useState("")
  const [addedId, setAddedId] = useState<string | null>(null)

  const filtered = RSG_PRODUCTS.filter((p) => {
    const matchesCat = category === "all" || p.category === category
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })

  const handleQuickAdd = (product: RsgProduct) => {
    onAddToCart(product)
    setAddedId(product.id)
    setTimeout(() => {
      setAddedId((cur) => (cur === product.id ? null : cur))
    }, 900)
  }

  return (
    <div className="space-y-3 pb-2">
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-[18px] font-semibold tracking-tight text-[#171717]">
            Pro shop
          </h1>
          <p className="mt-0.5 text-[12px] text-[#525252]">
            {filtered.length} products · 365-day money-back guarantee
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#737373]"
          strokeWidth={1.5}
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search simulators, enclosures, mats..."
          className="h-9 rounded-md border-black/8 bg-white pl-9 text-[13px]"
        />
      </div>

      {/* Category Filter Tabs */}
      <Tabs
        value={category}
        onValueChange={(val) => onCategoryChange(val as ShopFilterOption)}
        className="w-full"
      >
        <TabsList className="grid h-9 w-full grid-cols-5 rounded-md bg-[#F4F4F5] p-1">
          <TabsTrigger value="all" className="rounded px-1 text-[11px]">
            All
          </TabsTrigger>
          <TabsTrigger value="bundles" className="rounded px-1 text-[11px]">
            Studios
          </TabsTrigger>
          <TabsTrigger value="monitors" className="rounded px-1 text-[11px]">
            Monitors
          </TabsTrigger>
          <TabsTrigger value="enclosures" className="rounded px-1 text-[11px]">
            Bays
          </TabsTrigger>
          <TabsTrigger value="gear" className="rounded px-1 text-[11px]">
            Gear
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* 2-in-1 Card Grid: Image + Name + Price + Add */}
      {filtered.length === 0 ? (
        <Card className="rounded-md border border-black/8 bg-white py-8 text-center ring-0">
          <CardContent className="px-4">
            <p className="text-[13px] font-medium text-[#171717]">
              No matching products
            </p>
            <p className="mt-1 text-[12px] text-[#737373]">
              Try clearing your search or switching categories
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          {filtered.map((product) => {
            const isAdded = addedId === product.id
            return (
              <Card
                key={product.id}
                className="flex flex-col gap-0 overflow-hidden rounded-md border border-black/8 bg-white py-0 ring-0 transition-colors hover:border-black/15"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className={cn(
                    "aspect-square w-full overflow-hidden border-b border-black/8 bg-white focus:outline-none",
                    product.imageFit === "contain" ? "p-2" : "p-0"
                  )}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className={cn(
                      "h-full w-full",
                      product.imageFit === "contain"
                        ? "object-contain"
                        : "object-cover"
                    )}
                  />
                </button>

                <CardContent className="flex flex-1 flex-col justify-between p-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left focus:outline-none"
                  >
                    <h2 className="line-clamp-2 min-h-[2.1rem] text-[12px] leading-[1.35] font-medium text-[#171717]">
                      {product.name}
                    </h2>
                  </button>

                  <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-black/8 pt-2">
                    <span className="text-[13px] font-semibold text-[#171717] tabular-nums">
                      ${product.price.toLocaleString()}
                    </span>

                    <Button
                      size="sm"
                      onClick={() => handleQuickAdd(product)}
                      aria-label={`Add ${product.name} to cart`}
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
      )}
    </div>
  )
}
