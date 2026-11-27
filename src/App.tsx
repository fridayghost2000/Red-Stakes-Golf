import { useState } from "react"
import { MobileAppShell, type TabId } from "@/components/shell/MobileAppShell"
import { HomeScreen } from "@/components/screens/HomeScreen"
import { ShopScreen, type ShopFilterOption } from "@/components/screens/ShopScreen"
import { ClubScreen } from "@/components/screens/ClubScreen"
import { SpaceScreen } from "@/components/screens/SpaceScreen"
import { ProductDetailSheet } from "@/components/cart/ProductDetailSheet"
import { CartSheet, type CartItem } from "@/components/cart/CartSheet"
import type { RsgProduct } from "@/data/rsgData"

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home")
  const [shopCategory, setShopCategory] = useState<ShopFilterOption>("all")
  const [selectedProduct, setSelectedProduct] = useState<RsgProduct | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleBrowseCategory = (category: ShopFilterOption) => {
    setShopCategory(category)
    setActiveTab("shop")
  }

  const handleAddToCart = (product: RsgProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  return (
    <MobileAppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      cartCount={cartCount}
      onOpenCart={() => setCartOpen(true)}
      overlay={
        <>
          <ProductDetailSheet
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
          />
          <CartSheet
            open={cartOpen}
            items={cartItems}
            onClose={() => setCartOpen(false)}
            onUpdateQty={handleUpdateQty}
            onClear={() => setCartItems([])}
            onBrowseShop={() => handleBrowseCategory("all")}
          />
        </>
      }
    >
      {activeTab === "home" && (
        <HomeScreen
          onNavigate={setActiveTab}
          onBrowseCategory={handleBrowseCategory}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}
      {activeTab === "shop" && (
        <ShopScreen
          category={shopCategory}
          onCategoryChange={setShopCategory}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}
      {activeTab === "club" && <ClubScreen onAddToCart={handleAddToCart} />}
      {activeTab === "space" && (
        <SpaceScreen onSelectProduct={setSelectedProduct} />
      )}
    </MobileAppShell>
  )
}

export default App
