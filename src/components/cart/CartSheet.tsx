import { useState } from "react"
import { X, Plus, Minus, Trash2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { RsgProduct } from "@/data/rsgData"

export interface CartItem {
  product: RsgProduct
  quantity: number
}

interface CartSheetProps {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onUpdateQty: (productId: string, delta: number) => void
  onClear: () => void
}

export function CartSheet({
  open,
  items,
  onClose,
  onUpdateQty,
  onClear,
}: CartSheetProps) {
  const [submitted, setSubmitted] = useState(false)

  if (!open) return null

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-black/45 backdrop-blur-[1px]">
      <div className="flex max-h-[85%] flex-col rounded-t-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-3.5">
          <h2 className="font-[Montserrat] text-sm font-bold text-[#162135]">
            Your Golf Bag
          </h2>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              onClose()
            }}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-[#656B76] hover:bg-[#F8F8F8] hover:text-[#162135]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {submitted ? (
            <div className="flex flex-col items-center py-6 text-center">
              <CheckCircle2 className="h-10 w-10 text-[#518339]" />
              <h3 className="mt-3 font-[Montserrat] text-base font-bold text-[#162135]">
                Quote Summary Ready
              </h3>
              <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-[#656B76]">
                Your Red Stakes Golf setup summary (${subtotal.toLocaleString()})
                is prepared. Visit rsgolf.com to complete checkout with our
                365-Day Guarantee.
              </p>
              <Button
                onClick={() => {
                  setSubmitted(false)
                  onClear()
                  onClose()
                }}
                className="mt-5 h-9 rounded-xl bg-[#162135] px-5 text-xs font-semibold text-white"
              >
                Done
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-[Montserrat] text-sm font-bold text-[#162135]">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-[#656B76]">
                Add a launch monitor or studio bundle from the Shop tab.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-[Montserrat] text-xs font-bold text-[#162135]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#518339] tabular-nums">
                      ${(product.price * quantity).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label="Decrease quantity"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#162135] hover:bg-[#F8F8F8]"
                    >
                      {quantity === 1 ? (
                        <Trash2 className="h-3 w-3 text-[#C93333]" />
                      ) : (
                        <Minus className="h-3 w-3" />
                      )}
                    </button>
                    <span className="w-5 text-center text-xs font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label="Increase quantity"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#162135] hover:bg-[#F8F8F8]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!submitted && items.length > 0 && (
          <div className="space-y-3 border-t border-[#E5E5E5] bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#656B76]">
                Estimated Subtotal
              </span>
              <span className="font-[Montserrat] text-base font-extrabold text-[#162135] tabular-nums">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <Button
              onClick={() => setSubmitted(true)}
              className="h-10 w-full rounded-xl bg-[#C93333] text-xs font-semibold text-white hover:bg-[#A00000]"
            >
              Confirm Setup Summary
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
