import { Link } from "react-router-dom";
import { ArrowRight, Eye } from "lucide-react";
import { HeroSection } from "../components/home/HeroSection";
import { FeaturedMenu } from "../components/home/FeaturedMenu";
import { Testimonials } from "../components/home/Testimonials";

const AboutSnippet = () => (
  <section className="py-28 bg-espresso-950 relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.02] bg-grain pointer-events-none" />
    <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-125 h-125 rounded-full bg-espresso-700/10 blur-3xl" />

    <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="font-sans text-xs tracking-[0.35em] uppercase text-espresso-400 block mb-6">
            Our Story
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-cream-50 font-medium leading-tight mb-8">
            Born from the
            <br />
            <span className="italic text-espresso-300">highlands of</span>
            <br />
            Ethiopia.
          </h2>
          <p className="font-body text-cream-200/60 leading-relaxed mb-6">
            Aromo began as a single pour-over bar in Bole District, driven by a
            conviction that Ethiopia's extraordinary coffee heritage deserves to
            be celebrated with the same reverence found in Tokyo or Oslo.
          </p>
          <p className="font-body text-cream-200/60 leading-relaxed mb-10">
            Every cup we serve traces back to a farmer we know by name — and
            every visit to Aromo is designed to honour that relationship.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/about"
              className="btn-outline border-espresso-700 text-cream-200 hover:bg-espresso-700 hover:text-white hover:border-espresso-700"
            >
              Our Story <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/virtual-tour"
              className="inline-flex items-center gap-2 font-sans text-sm tracking-wider uppercase text-espresso-400 hover:text-espresso-200 transition-colors"
            >
              <Eye className="w-4 h-4" />
              Virtual Tour
            </Link>
          </div>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80",
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
            "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80",
            "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&q=80",
          ].map((src, i) => (
            <div
              key={i}
              className={`overflow-hidden ${i === 1 ? "mt-6" : ""} ${i === 3 ? "-mt-6" : ""}`}
            >
              <img
                src={src}
                alt="Coffee house"
                className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const VirtualTourBanner = () => (
  <section className="relative py-28 overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80"
      alt="Coffee house interior"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-espresso-950/75" />
    <div className="relative text-center max-w-2xl mx-auto px-6">
      <span className="font-sans text-xs tracking-[0.35em] uppercase text-espresso-400 block mb-6">
        Explore From Anywhere
      </span>
      <h2 className="font-display text-5xl md:text-6xl text-cream-50 font-medium mb-6">
        Take a Virtual Tour
      </h2>
      <p className="font-body text-cream-200/60 leading-relaxed mb-10">
        Can't visit in person? Step inside Aromo with our 360° virtual tour and
        discover every corner — from the brew bar to the garden terrace.
      </p>
      <Link
        to="/virtual-tour"
        className="btn-primary bg-espresso-500 hover:bg-espresso-400"
      >
        Start the Tour <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </section>
);

const ReservationCTA = () => (
  <section className="py-24 bg-cream-100">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
      <div>
        <span className="section-label">Join Us</span>
        <h2 className="font-display text-4xl md:text-5xl text-espresso-950 font-medium">
          Reserve Your Table
        </h2>
      </div>
      <div className="flex gap-4 shrink-0">
        <Link to="/reservation" className="btn-primary">
          Book Now <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/contact" className="btn-outline">
          Contact Us
        </Link>
      </div>
    </div>
  </section>
);

export const HomePage = () => (
  <>
    <HeroSection />
    <FeaturedMenu />
    <AboutSnippet />
    <VirtualTourBanner />
    <Testimonials />
    <ReservationCTA />
  </>
);
