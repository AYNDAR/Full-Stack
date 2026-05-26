import { ShoppingBag, X, Minus, Plus } from "lucide-react";
import { MenuList } from "../components/menu/MenuList";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";

// Define the type for cart items (adjust according to your CartContext)
interface CartItem {
  _id: string; // or 'id' if your backend returns 'id'
  name: string;
  price: number;
  quantity: number;
}

const CartSidebar = () => {
  const { items, removeItem, updateQuantity, total, count } = useCart();

  if (count === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="bg-espresso-950 text-cream-50 shadow-2xl min-w-75 max-w-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-espresso-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-espresso-400" />
            <span className="font-sans text-sm font-medium">Your Order</span>
            <span className="bg-espresso-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-sans">
              {count}
            </span>
          </div>
        </div>

        <div className="max-h-64 overflow-y-auto">
          {items.map((item: CartItem) => (
            <div
              key={item._id}
              className="flex items-center gap-3 px-5 py-3 border-b border-espresso-900"
            >
              <span className="text-lg">☕</span>
              <div className="flex-1 min-w-0">
                <p className="font-sans text-xs font-medium text-cream-100 truncate">
                  {item.name}
                </p>
                <p className="font-sans text-xs text-espresso-400">
                  {formatPrice(item.price)}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  className="w-5 h-5 flex items-center justify-center text-espresso-400 hover:text-cream-100"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-sans text-xs w-5 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="w-5 h-5 flex items-center justify-center text-espresso-400 hover:text-cream-100"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <button
                onClick={() => removeItem(item._id)}
                className="text-espresso-600 hover:text-red-400 transition-colors"
                aria-label="Remove item"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="px-5 py-4">
          <div className="flex justify-between items-center mb-4">
            <span className="font-sans text-sm text-espresso-400">Total</span>
            <span className="font-display text-lg text-cream-50">
              {formatPrice(total)}
            </span>
          </div>
          <button
            className="w-full py-3 bg-espresso-500 hover:bg-espresso-400 text-white font-sans text-xs tracking-wider uppercase transition-colors"
            aria-label="Place order"
          >
            Place Order (In-Café)
          </button>
        </div>
      </div>
    </div>
  );
};

export const MenuPage = () => (
  <>
    {/* Page Hero */}
    <div className="page-hero">
      <img
        src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1400&q=80"
        alt="Menu"
        className="page-hero-bg object-cover"
      />
      <div className="page-hero-overlay" />
      <div className="relative page-container text-center">
        <span className="section-label text-espresso-400">
          Aromo Coffee House
        </span>
        <h1 className="font-display text-6xl md:text-7xl text-cream-50 font-medium">
          Our Menu
        </h1>
        <p className="font-body text-cream-200/60 mt-6 max-w-lg mx-auto leading-relaxed">
          Seasonal, sourced, and made with intention. Every item has a story.
        </p>
      </div>
    </div>

    {/* Menu Content */}
    <section className="py-20 bg-cream-50">
      <div className="page-container">
        <MenuList />
      </div>
    </section>

    <CartSidebar />
  </>
);
