import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

export const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden bg-espresso-950">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&q=80"
        alt="Coffee atmosphere"
        className="w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-linear-to-r from-espresso-950 via-espresso-950/80 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-espresso-950 via-transparent to-espresso-950/40" />
    </div>

    {/* Grain overlay (you may remove if not used) */}
    <div className="absolute inset-0 opacity-[0.03] bg-grain pointer-events-none" />

    {/* Floating orbs */}
    <div className="absolute right-1/4 top-1/3 w-96 h-96 rounded-full bg-espresso-600/10 blur-3xl animate-float" />
    <div className="absolute right-1/3 bottom-1/4 w-64 h-64 rounded-full bg-amber-600/10 blur-3xl animate-float animation-delay-3000" />

    {/* Content */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-20">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-3 mb-8 animate-fade-in animation-delay-200">
          <div className="w-8 h-px bg-espresso-400" />
          <span className="font-sans text-xs tracking-[0.4em] uppercase text-espresso-400">
            Est. 2019 · Addis Ababa
          </span>
        </div>

        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-medium leading-[0.9] text-cream-50 mb-8 animate-fade-up animation-delay-400">
          Where Every
          <br />
          <span className="italic text-espresso-300">Cup Tells</span>
          <br />a Story.
        </h1>

        <p className="font-body text-lg text-cream-200/60 leading-relaxed max-w-lg mb-12 animate-fade-up animation-delay-600">
          Specialty coffee sourced from Ethiopia's finest highlands, brewed by
          artisans who believe in the ritual as much as the result.
        </p>

        <div className="flex flex-wrap items-center gap-5 animate-fade-up animation-delay-800">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-espresso-500 hover:bg-espresso-400 text-white font-sans text-sm tracking-wider uppercase transition-all duration-300"
          >
            Explore Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/virtual-tour"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-cream-200/20 hover:border-cream-200/50 text-cream-200 font-sans text-sm tracking-wider uppercase transition-all duration-300"
          >
            <Play className="w-4 h-4" />
            Virtual Tour
          </Link>
        </div>
      </div>
    </div>

    {/* Bottom stats */}
    <div className="absolute bottom-0 left-0 right-0 border-t border-espresso-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-3 divide-x divide-espresso-800/50">
          {[
            ["12+", "Origins"],
            ["4", "Brew Methods"],
            ["Daily", "Fresh Roast"],
          ].map(([val, label]) => (
            <div key={label} className="py-6 px-8 text-center">
              <div className="font-display text-2xl text-cream-100">{val}</div>
              <div className="font-sans text-xs text-espresso-400 tracking-wider uppercase mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
