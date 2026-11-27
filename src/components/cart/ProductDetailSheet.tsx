import { useState } from "react"
import { X, Check, ExternalLink, Ruler } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { RsgProduct } from "@/data/rsgData"
import { cn } from "@/lib/utils"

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
  const [galleryState, setGalleryState] = useState<{
    productId: string
    idx: number
  }>({ productId: "", idx: 0 })

  if (!product) return null

  const activeImageIdx =
    galleryState.productId === product.id ? galleryState.idx : 0

  const images =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image]
  const currentImg = images[activeImageIdx] ?? product.image

  const categoryLabel =
    product.category === "bundles"
      ? "Complete studio"
      : product.category === "monitors"
        ? "Launch monitor"
        : product.category === "enclosures"
          ? "Impact enclosure"
          : "Gear & Club"

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/45">
      <div className="flex max-h-[88%] flex-col rounded-t-lg bg-white shadow-lg">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-black/8 px-4 py-3.5">
          <div className="min-w-0 pr-2">
            <Badge
              variant="secondary"
              className="rounded-md text-[11px] font-normal text-[#525252]"
            >
              {categoryLabel}
            </Badge>
            <h2 className="mt-1 text-[16px] font-semibold text-[#171717]">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-md p-1.5 text-[#737373] hover:bg-[#F4F4F5] hover:text-[#171717]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <div className="space-y-2">
            <div className="h-44 w-full overflow-hidden rounded-md border border-black/8 bg-white">
              <img
                src={currentImg}
                alt={product.name}
                className="h-full w-full object-contain p-1"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() =>
                      setGalleryState({ productId: product.id, idx })
                    }
                    className={cn(
                      "h-12 w-12 overflow-hidden rounded-md border bg-white p-0.5 transition-colors",
                      idx === activeImageIdx
                        ? "border-[#B82929]"
                        : "border-black/8 opacity-75 hover:opacity-100"
                    )}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-cover rounded-[5px]"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-[22px] font-semibold text-[#171717] tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#525252]">
              <Ruler className="h-4 w-4 text-[#737373]" strokeWidth={1.5} />
              {product.minSpace}
            </span>
          </div>

          <p className="text-[13px] leading-relaxed text-[#525252]">
            {product.summary}
          </p>

          <Separator className="bg-black/8" />

          <div className="space-y-2 rounded-md border border-black/8 bg-[#F4F4F5] p-3">
            <p className="text-[12px] font-medium text-[#171717]">
              What&apos;s included
            </p>
            {product.highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-[12px] text-[#525252]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#16A34A]" strokeWidth={1.5} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="space-y-2 border-t border-black/8 bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <Button
            onClick={() => {
              onAddToCart(product)
              onClose()
            }}
            className="h-10 w-full rounded-md bg-[#B82929] text-[13px] font-medium text-white hover:bg-[#991F1F]"
          >
            Add to cart — ${product.price.toLocaleString()}
          </Button>
          <a
            href={product.url}
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-full items-center justify-center gap-1.5 text-[12px] font-medium text-[#525252] hover:text-[#171717]"
          >
            View on rsgolf.com
            <ExternalLink className="h-3.5 w-3.5 text-[#737373]" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  )
}
