import { useState } from 'react';
import { useMenu } from '../../hooks/useMenu';
import { MenuItemCard } from './MenuItemCard';
import { Spinner } from '../common/Spinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { categoryLabel } from '../../utils/helpers';

const CATEGORIES = ['all', 'espresso', 'filter', 'specialty', 'tea', 'pastry', 'seasonal'] as const;
type Category = (typeof CATEGORIES)[number];

export const MenuList = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const { items, loading, error } = useMenu(
    activeCategory === 'all' ? {} : { category: activeCategory }
  );

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`font-sans text-xs tracking-[0.2em] uppercase px-4 py-2 border transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-espresso-700 border-espresso-700 text-white'
                : 'border-espresso-200 text-espresso-600 hover:border-espresso-400 hover:text-espresso-800'
            }`}
          >
            {cat === 'all' ? 'All Items' : categoryLabel[cat]}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <Spinner label="Brewing the menu…" />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : items.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-body text-espresso-400 text-lg">No items found in this category.</p>
        </div>
      ) : (
        <>
          <p className="font-sans text-xs text-espresso-400 tracking-wider uppercase mb-8">
            {items.length} item{items.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <MenuItemCard key={item._id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
