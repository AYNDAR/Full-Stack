import { ShoppingBag, Tag } from "lucide-react";
import type { MenuItem } from "../../types";
import {
  formatPrice,
  categoryLabel,
  categoryColors,
} from "../../utils/helpers";
import { useCart } from "../../context/CartContext";

interface Props {
  item: MenuItem;
}

const categoryEmoji: Record<string, string> = {
  espresso: "☕",
  filter: "🫖",
  specialty: "✨",
  tea: "🍵",
  pastry: "🥐",
  seasonal: "🌸",
};

export const MenuItemCard = ({ item }: Props) => {
  const { addItem } = useCart();

  return (
    <article className="group relative bg-white border border-espresso-100 hover:border-espresso-200 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso-900/5 flex flex-col">
      {/* Image / Visual */}
      <div className="relative h-52 overflow-hidden bg-linear-to-br from-espresso-100 to-espresso-200 flex items-center justify-center">
        <div className="absolute inset-0 bg-linear-to-br from-espresso-200/60 via-espresso-300/40 to-espresso-500/30 group-hover:opacity-75 transition-opacity duration-500" />
        <span className="relative z-10 text-5xl select-none">
          {categoryEmoji[item.category] || "☕"}
        </span>

        {/* Category badge */}
        <span
          className={`absolute top-3 left-3 font-sans text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 ${categoryColors[item.category]}`}
        >
          {categoryLabel[item.category]}
        </span>

        {item.featured && (
          <span className="absolute top-3 right-3 font-sans text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-espresso-700 text-cream-50">
            Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-display text-xl font-medium text-espresso-950 leading-snug group-hover:text-espresso-700 transition-colors">
            {item.name}
          </h3>
          <span className="font-sans text-lg font-semibold text-espresso-700 shrink-0 tabular-nums">
            {formatPrice(item.price)}
          </span>
        </div>

        <p className="font-body text-sm text-espresso-500 leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 font-sans text-[10px] tracking-wide uppercase px-2 py-0.5 border border-espresso-200 text-espresso-500"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Add to order */}
        <button
          onClick={() => addItem(item)}
          className="mt-5 w-full flex items-center justify-center gap-2 py-3 border border-espresso-200 text-espresso-700 font-sans text-xs tracking-wider uppercase hover:bg-espresso-700 hover:text-white hover:border-espresso-700 transition-all duration-300"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Order
        </button>
      </div>
    </article>
  );
};
