import { useState } from "react"
import { X, Plus, Minus, Trash2, Check, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RSG_PROMO, type RsgProduct } from "@/data/rsgData"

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
  onBrowseShop: () => void
}

export function CartSheet({
  open,
  items,
  onClose,
  onUpdateQty,
  onClear,
  onBrowseShop,
}: CartSheetProps) {
  const [submitted, setSubmitted] = useState(false)
  const [promoInput, setPromoInput] = useState("")
  const [discountRate, setDiscountRate] = useState<number>(0)
  const [appliedCode, setAppliedCode] = useState<string>("")

  if (!open) return null

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const discount = Math.round(subtotal * (discountRate / 100))
  const total = subtotal - discount
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase()
    if (code === RSG_PROMO.code) {
      setDiscountRate(RSG_PROMO.discountPercent)
      setAppliedCode(RSG_PROMO.code)
    } else if (code === "SERVICE15") {
      setDiscountRate(15)
      setAppliedCode("SERVICE15")
    }
  }

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-black/45">
      <div className="flex max-h-[88%] flex-col rounded-t-lg bg-white shadow-lg">
        <div className="flex items-center justify-between border-b border-black/8 px-4 py-3.5">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-[#525252]" strokeWidth={1.5} />
            <h2 className="text-[15px] font-semibold text-[#171717]">
              Cart {itemCount > 0 ? `(${itemCount})` : ""}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              onClose()
            }}
            aria-label="Close cart"
            className="rounded-md p-1.5 text-[#737373] hover:bg-[#F4F4F5] hover:text-[#171717]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {submitted ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#F4F4F5]">
                <Check className="h-5 w-5 text-[#16A34A]" strokeWidth={1.5} />
              </div>
              <h3 className="mt-3 text-[16px] font-semibold text-[#171717]">
                Order summary ready
              </h3>
              <p className="mt-1 max-w-[260px] text-[12px] leading-relaxed text-[#525252] tabular-nums">
                Estimated total ${total.toLocaleString()} prepared. Includes
                30-minute studio consultation &amp; 365-day money-back guarantee.
              </p>
              <Button
                onClick={() => {
                  setSubmitted(false)
                  setDiscountRate(0)
                  setAppliedCode("")
                  setPromoInput("")
                  onClear()
                  onClose()
                }}
                className="mt-5 h-9 rounded-md bg-[#171717] px-5 text-[13px] font-medium text-white"
              >
                Done
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[14px] font-medium text-[#171717]">
                Your cart is empty
              </p>
              <p className="mt-1 text-[12px] text-[#737373]">
                Explore simulators, launch monitors, and enclosures in the Pro
                Shop
              </p>
              <Button
                onClick={() => {
                  onClose()
                  onBrowseShop()
                }}
                className="mt-4 h-9 rounded-md bg-[#171717] px-4 text-[12px] font-medium text-white hover:bg-[#B82929]"
              >
                Browse Pro Shop
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-md border border-black/8 p-2.5"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-12 shrink-0 rounded border border-black/8 bg-white object-contain p-0.5"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium text-[#171717]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#525252] tabular-nums">
                      ${(product.price * quantity).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label="Decrease quantity"
                      className="flex h-7 w-7 items-center justify-center rounded border border-black/8 text-[#171717] hover:bg-[#F4F4F5]"
                    >
                      {quantity === 1 ? (
                        <Trash2 className="h-3.5 w-3.5 text-[#B82929]" strokeWidth={1.5} />
                      ) : (
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      )}
                    </button>
                    <span className="w-5 text-center text-[12px] font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label="Increase quantity"
                      className="flex h-7 w-7 items-center justify-center rounded border border-black/8 text-[#171717] hover:bg-[#F4F4F5]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Promo Code Input */}
              <div className="flex gap-2 pt-1">
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (BF20 or SERVICE15)"
                  className="h-9 rounded-md border-black/8 text-[12px]"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleApplyPromo}
                  className="h-9 rounded-md border-black/8 px-3 text-[12px] font-medium"
                >
                  Apply
                </Button>
              </div>
            </div>
          )}
        </div>

        {!submitted && items.length > 0 && (
          <div className="space-y-2.5 border-t border-black/8 bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="space-y-1 text-[12px] text-[#525252]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>US shipping &amp; studio consult</span>
                <span className="text-[#16A34A]">Free</span>
              </div>
              {discountRate > 0 && (
                <div className="flex items-center justify-between text-[#16A34A] tabular-nums">
                  <span>
                    Promo {appliedCode} ({discountRate}% off)
                  </span>
                  <span>-${discount.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-black/8 pt-2">
              <span className="text-[13px] font-medium text-[#171717]">
                Estimated total
              </span>
              <span className="text-[16px] font-semibold text-[#171717] tabular-nums">
                ${total.toLocaleString()}
              </span>
            </div>

            <Button
              onClick={() => setSubmitted(true)}
              className="h-10 w-full rounded-md bg-[#B82929] text-[13px] font-medium text-white hover:bg-[#991F1F]"
            >
              Proceed to checkout
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
