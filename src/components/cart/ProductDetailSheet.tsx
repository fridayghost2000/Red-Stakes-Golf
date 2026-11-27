import { X, CheckCircle2, ExternalLink, Ruler } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { RsgProduct } from "@/data/rsgData"

interface ProductDetailSheetProps {
  product: RsgProduct | null
  onClose: () => void
  onAddToCart: (product: RsgProduct) => void
}

export function ProductDetailSheet({
  product,
  onClose,
  onAddToCart,
}: ProductDetailSheetProps) {
  if (!product) return null

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/45 backdrop-blur-[1px]">
      <div className="flex max-h-[85%] flex-col rounded-t-2xl bg-white shadow-xl">
        {/* Handle & Header */}
        <div className="flex items-start justify-between border-b border-[#E5E5E5] px-4 py-3.5">
          <div>
            <span className="text-[10px] font-semibold tracking-wider text-[#C93333] uppercase">
              {product.category === "bundles"
                ? "Complete Studio"
                : "Launch Monitor"}
            </span>
            <h2 className="mt-0.5 font-[Montserrat] text-base font-bold text-[#162135]">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-full p-1.5 text-[#656B76] hover:bg-[#F8F8F8] hover:text-[#162135]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Specs */}
        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F8F8F8]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex items-baseline justify-between">
            <span className="font-[Montserrat] text-2xl font-extrabold text-[#518339] tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#656B76]">
              <Ruler className="h-3.5 w-3.5" />
              {product.minSpace}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#656B76]">
            {product.summary}
          </p>

          <div className="space-y-2 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-3">
            <p className="font-[Montserrat] text-[11px] font-bold tracking-wider text-[#162135] uppercase">
              What&apos;s Included
            </p>
            {product.highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs text-[#162135]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#518339]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="space-y-2 border-t border-[#E5E5E5] bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <Button
            onClick={() => {
              onAddToCart(product)
              onClose()
            }}
            className="h-10 w-full rounded-xl bg-[#C93333] text-xs font-semibold text-white hover:bg-[#A00000]"
          >
            Add to Bag — ${product.price.toLocaleString()}
          </Button>
          <a
            href={product.url}
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#656B76] hover:text-[#162135]"
          >
            View on rsgolf.com
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  )
}
