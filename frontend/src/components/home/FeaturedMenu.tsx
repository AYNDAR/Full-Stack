import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useMenu } from "../../hooks/useMenu";
import { Spinner } from "../common/Spinner";
import { formatPrice } from "../../utils/helpers";

export const FeaturedMenu = () => {
  const { items, loading } = useMenu({ featured: true });

  return (
    <section className="py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-espresso-500 block mb-4">
              Curated Selections
            </span>
            <h2 className="font-display text-5xl md:text-6xl font-medium text-espresso-950 leading-tight">
              Our Signatures
            </h2>
          </div>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 font-sans text-sm tracking-wider uppercase text-espresso-600 hover:text-espresso-900 transition-colors"
          >
            Full Menu{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <Spinner label="Brewing the menu..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.slice(0, 6).map((item, i) => (
              <div
                key={item._id}
                className="group relative bg-white border border-espresso-100 hover:border-espresso-200 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso-900/5"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Category tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="font-sans text-[10px] tracking-[0.25em] uppercase bg-espresso-950 text-cream-100 px-2.5 py-1">
                    {item.category}
                  </span>
                </div>

                {/* Image placeholder with gradient */}
                <div className="h-52 overflow-hidden bg-espresso-100 relative">
                  <div className="absolute inset-0 bg-linear-to-br from-espresso-200 to-espresso-400 opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-espresso-600/20 border border-espresso-500/30 flex items-center justify-center">
                      <span className="text-3xl">☕</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-display text-xl font-medium text-espresso-950 leading-snug">
                      {item.name}
                    </h3>
                    <span className="font-sans text-lg font-semibold text-espresso-700 shrink-0 ml-3">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="font-body text-sm text-espresso-500 leading-relaxed">
                    {item.description}
                  </p>

                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-sans text-[10px] tracking-wide uppercase px-2 py-0.5 border border-espresso-200 text-espresso-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
