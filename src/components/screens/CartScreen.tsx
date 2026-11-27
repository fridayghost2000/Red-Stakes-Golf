import { useState } from "react"
import { Plus, Minus, Trash2, CheckCircle2, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CartItem } from "@/components/cart/CartSheet"
import type { TabId } from "@/components/shell/MobileAppShell"

interface CartScreenProps {
  items: CartItem[]
  onUpdateQty: (productId: string, delta: number) => void
  onClear: () => void
  onNavigate: (tab: TabId) => void
}

export function CartScreen({
  items,
  onUpdateQty,
  onClear,
  onNavigate,
}: CartScreenProps) {
  const [submitted, setSubmitted] = useState(false)

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-[#E5E5E5] bg-white px-5 py-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-[#518339]" />
        <h2 className="mt-3 font-[Montserrat] text-base font-bold text-[#162135]">
          Quote Summary Ready
        </h2>
        <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-[#656B76]">
          Your Red Stakes Golf setup summary (${subtotal.toLocaleString()}) is
          prepared. Visit rsgolf.com to complete checkout with our 365-Day
          Guarantee.
        </p>
        <Button
          onClick={() => {
            setSubmitted(false)
            onClear()
            onNavigate("home")
          }}
          className="mt-5 h-9 rounded-xl bg-[#162135] px-5 text-xs font-semibold text-white"
        >
          Done
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-2">
      <div>
        <h1 className="font-[Montserrat] text-lg font-extrabold tracking-tight text-[#162135]">
          Your Cart
        </h1>
        <p className="text-xs text-[#656B76]">
          Review your selected simulators and launch monitors.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-[#E5E5E5] bg-white px-5 py-10 text-center">
          <ShoppingBag className="h-8 w-8 text-[#656B76]/50" />
          <p className="mt-3 font-[Montserrat] text-sm font-bold text-[#162135]">
            Your cart is empty
          </p>
          <p className="mt-1 text-xs text-[#656B76]">
            Add a launch monitor or studio bundle from the Shop tab.
          </p>
          <Button
            onClick={() => onNavigate("shop")}
            className="mt-4 h-9 rounded-lg bg-[#C93333] px-4 text-xs font-semibold text-white hover:bg-[#A00000]"
          >
            Browse Simulators
          </Button>
        </div>
      ) : (
        <>
          <div className="space-y-2.5">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] bg-white p-3.5"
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

          <section className="space-y-3 rounded-xl border border-[#E5E5E5] bg-white p-4">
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
          </section>
        </>
      )}
    </div>
  )
}
