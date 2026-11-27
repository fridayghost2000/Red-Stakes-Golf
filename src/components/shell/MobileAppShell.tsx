import type { ReactNode } from "react"
import { Home, Store, Activity, ShoppingCart } from "lucide-react"
import { useViewport } from "@/hooks/useViewport"
import { PhoneFrame } from "@/components/shell/PhoneFrame"
import { cn } from "@/lib/utils"

export type TabId = "home" | "shop" | "club" | "cart"

interface MobileAppShellProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  cartCount: number
  children: ReactNode
  overlay?: ReactNode
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "shop", label: "Shop", icon: Store },
  { id: "club", label: "RSG Club", icon: Activity },
  { id: "cart", label: "Cart", icon: ShoppingCart },
]

/**
 * Adaptive mobile app shell:
 * - <= 1200px (mobile & tablet): renders edge-to-edge full-screen native app layout.
 * - > 1200px (desktop): centers the app inside a 360x760 mobile device frame.
 */
export function MobileAppShell({
  activeTab,
  onTabChange,
  cartCount,
  children,
  overlay,
}: MobileAppShellProps) {
  const { isNative } = useViewport()

  const appContent = (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F8F8F8] text-[#162135]">
      {/* Fixed App Header */}
      <header className="flex h-14 shrink-0 items-center justify-center border-b border-[#E5E5E5] bg-white px-4">
        <button
          type="button"
          onClick={() => onTabChange("home")}
          className="flex items-center gap-2 focus:outline-none"
          aria-label="Red Stakes Golf Home"
        >
          <img
            src="/RSG_MASTER_LOGO.avif"
            alt="Red Stakes Golf"
            className="h-7 w-auto object-contain"
          />
        </button>
      </header>

      {/* Scrollable Main Content */}
      <main className="no-scrollbar flex-1 overflow-y-auto overscroll-y-contain px-4 py-4">
        {children}
      </main>

      {/* Fixed Bottom Navigation */}
      <nav
        aria-label="Primary navigation"
        className="grid h-16 shrink-0 grid-cols-4 border-t border-[#E5E5E5] bg-white pb-[env(safe-area-inset-bottom)]"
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
                "relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
                isActive
                  ? "text-[#C93333]"
                  : "text-[#656B76] hover:text-[#162135]"
              )}
            >
              {isActive && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#C93333]" />
              )}
              <div className="relative">
                <Icon
                  className="h-5 w-5"
                  strokeWidth={isActive ? 2.25 : 1.75}
                />
                {item.id === "cart" && cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C93333] px-1 text-[9px] font-bold text-white tabular-nums">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="font-[Montserrat] tracking-tight">
                {item.label}
              </span>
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
      <div className="fixed inset-0 flex h-dvh w-full flex-col overflow-hidden bg-[#F8F8F8] overscroll-none">
        {appContent}
      </div>
    )
  }

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-6"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #F4F5F7 0%, #E5E7EB 55%, #D1D5DB 100%)",
      }}
    >
      {/* Subtle brand-tinted ambient glow behind device */}
      <div
        aria-hidden
        className="pointer-events-none fixed top-1/2 left-1/2 h-[680px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[60px]"
        style={{
          background:
            "radial-gradient(circle, rgba(201, 51, 51, 0.08) 0%, rgba(22, 33, 53, 0.06) 50%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        <PhoneFrame>{appContent}</PhoneFrame>
      </div>
    </div>
  )
}
