import type { ReactNode } from "react"
import { Home, Store, Activity, SlidersHorizontal, ShoppingCart } from "lucide-react"
import { useViewport } from "@/hooks/useViewport"
import { PhoneFrame } from "@/components/shell/PhoneFrame"
import { cn } from "@/lib/utils"

export type TabId = "home" | "shop" | "club" | "space"

interface MobileAppShellProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  cartCount: number
  onOpenCart: () => void
  children: ReactNode
  overlay?: ReactNode
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "shop", label: "Shop", icon: Store },
  { id: "club", label: "RSG Club", icon: Activity },
  { id: "space", label: "Setup", icon: SlidersHorizontal },
]

/**
 * Adaptive mobile app shell:
 * - <= 1200px: edge-to-edge native app layout.
 * - > 1200px: centered 360x760 mobile device frame on a neutral studio surface.
 */
export function MobileAppShell({
  activeTab,
  onTabChange,
  cartCount,
  onOpenCart,
  children,
  overlay,
}: MobileAppShellProps) {
  const { isNative } = useViewport()

  const appContent = (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#FAFAFA] text-[#171717]">
      {/* Top App Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-black/8 bg-white px-5 pt-1">
        <button
          type="button"
          onClick={() => onTabChange("home")}
          className="flex items-center focus:outline-none"
          aria-label="Red Stakes Golf Home"
        >
          <img
            src="/rsg-logo.png"
            alt="Red Stakes Golf"
            className="h-5 w-auto object-contain"
          />
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-black/8 bg-[#F4F4F5] text-[#171717] transition-colors hover:bg-white"
          aria-label="Open cart"
        >
          <ShoppingCart className="h-4 w-4 text-[#171717]" strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B82929] px-1 text-[10px] font-medium text-white tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto overscroll-y-contain px-4 py-4">
        {children}
      </main>

      {/* Bottom Tab Bar */}
      <nav
        aria-label="Primary navigation"
        className="grid h-16 shrink-0 grid-cols-4 border-t border-black/8 bg-white pb-[env(safe-area-inset-bottom)]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 text-[12px] transition-colors",
                isActive
                  ? "font-medium text-[#B82929]"
                  : "font-normal text-[#737373] hover:text-[#171717]"
              )}
            >
              {isActive && (
                <span className="absolute top-0 h-0.5 w-8 bg-[#B82929]" />
              )}
              <Icon className="h-4 w-4" strokeWidth={1.5} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* In-frame modal/sheet overlays */}
      {overlay}
    </div>
  )

  if (isNative) {
    return (
      <div className="fixed inset-0 flex h-dvh w-full flex-col overflow-hidden bg-[#FAFAFA] overscroll-none">
        {appContent}
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#ECEEF1] p-6">
      <div className="relative z-10">
        <PhoneFrame>{appContent}</PhoneFrame>
      </div>
    </div>
  )
}
