const testimonials = [
  { name: 'Meron T.', role: 'Regular Guest', text: 'Aromo isn\'t just coffee — it\'s a ritual. Every pour tastes like the barista genuinely cared about your morning.', rating: 5 },
  { name: 'James R.', role: 'Coffee Enthusiast', text: 'The Ethiopian Yirgacheffe here is the best I\'ve had outside of actually visiting the farm. Extraordinary sourcing.', rating: 5 },
  { name: 'Liya A.', role: 'Remote Worker', text: 'I\'ve written half a novel in that reading corner. The ambiance is just right — quiet enough to focus, warm enough to stay.', rating: 5 },
];

export const Testimonials = () => (
  <section className="py-28 bg-espresso-950 relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.02] bg-grain pointer-events-none" />
    <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-espresso-700/10 blur-3xl" />

    <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-16">
        <span className="font-sans text-xs tracking-[0.3em] uppercase text-espresso-400 block mb-4">Guest Stories</span>
        <h2 className="font-display text-5xl text-cream-50 italic">What Our Guests Say</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="border border-espresso-800 p-8 hover:border-espresso-600 transition-colors group">
            <div className="flex gap-0.5 mb-6">
              {Array.from({ length: t.rating }).map((_, j) => (
                <svg key={j} className="w-4 h-4 text-espresso-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <blockquote className="font-body text-cream-200/70 leading-relaxed mb-8 italic">"{t.text}"</blockquote>
            <div>
              <div className="font-sans font-medium text-cream-100 text-sm">{t.name}</div>
              <div className="font-sans text-xs text-espresso-500 mt-0.5 tracking-wide">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
