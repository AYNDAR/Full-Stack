import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Award, Heart, Coffee } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Source with Care",
    desc: "We visit every farm we work with. Traceability isn't a marketing line — it's a commitment to the people who grow your coffee.",
  },
  {
    icon: Award,
    title: "Craft Without Compromise",
    desc: "From water temperature to grind size, every variable is dialed in. We believe good coffee requires both science and soul.",
  },
  {
    icon: Heart,
    title: "Community First",
    desc: "Aromo is a gathering place. We support local artists, host events, and believe a coffee house is at its best when it belongs to its neighbourhood.",
  },
  {
    icon: Coffee,
    title: "Seasonality Matters",
    desc: "Like great wine, great coffee changes with the harvest. Our rotating filter bar reflects what's best from origin right now.",
  },
];

const team = [
  {
    name: "Selam Bekele",
    role: "Founder & Head Roaster",
    bio: "Former Cup of Excellence judge. Grew up drinking coffee at her grandmother's jebena ceremony in Jimma.",
  },
  {
    name: "Dawit Haile",
    role: "Head Barista",
    bio: "SCA-certified and two-time Ethiopian Barista Championship finalist. Obsessed with milk texture.",
  },
  {
    name: "Marta Getachew",
    role: "Pastry Chef",
    bio: "Trained in Vienna, returned to Addis to bake with local ingredients and seasonal produce.",
  },
];

export const AboutPage = () => (
  <>
    {/* Hero */}
    <div className="page-hero min-h-[60vh] flex items-end">
      <img
        src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1400&q=80"
        alt="Our team"
        className="page-hero-bg object-cover"
      />
      <div className="page-hero-overlay" />
      <div className="relative page-container pb-20 pt-40">
        <span className="section-label text-espresso-400">Who We Are</span>
        <h1 className="font-display text-6xl md:text-7xl text-cream-50 font-medium max-w-2xl leading-tight">
          More Than a <span className="italic">Coffee Shop</span>
        </h1>
      </div>
    </div>

    {/* Origin Story */}
    <section className="py-28 bg-cream-50">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="section-label">Our Beginning</span>
            <h2 className="section-heading mb-8">
              From a Single Jebena to a Full Bar
            </h2>
            <div className="space-y-5 font-body text-espresso-600 leading-relaxed">
              <p>
                Aromo started with a simple idea: what if the extraordinary
                coffee that Ethiopia has given the world was served with the
                same reverence and craft found in the world's best specialty
                cafés?
              </p>
              <p>
                Founder Selam Bekele opened the first Aromo in 2019 in a 40m²
                space in Bole District. The brew bar was a salvaged timber slab.
                The espresso machine was a second-hand La Marzocca. The cups
                were handmade by a potter in Entoto.
              </p>
              <p>
                Today Aromo serves hundreds of guests daily, but the philosophy
                hasn't changed: find the best coffee, understand it deeply, and
                serve it honestly.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&q=80"
              alt="Interior"
              className="w-full aspect-4/5 object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-espresso-950 p-6 max-w-55">
              <div className="font-display text-4xl text-cream-50 mb-1">
                2019
              </div>
              <p className="font-sans text-xs text-espresso-400 tracking-wide">
                Year we opened our doors
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-28 bg-espresso-950">
      <div className="page-container">
        <div className="text-center mb-16">
          <span className="section-label text-espresso-400">
            What We Stand For
          </span>
          <h2 className="font-display text-5xl text-cream-50">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="border border-espresso-800 p-8 hover:border-espresso-600 transition-colors group"
            >
              <div className="w-10 h-10 border border-espresso-700 flex items-center justify-center mb-6 group-hover:border-espresso-500 transition-colors">
                <Icon className="w-5 h-5 text-espresso-400 group-hover:text-espresso-300 transition-colors" />
              </div>
              <h3 className="font-display text-xl text-cream-50 mb-3">
                {title}
              </h3>
              <p className="font-sans text-sm text-espresso-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-28 bg-cream-50">
      <div className="page-container">
        <div className="mb-16">
          <span className="section-label">The People</span>
          <h2 className="section-heading">Behind Every Cup</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-3/4 bg-espresso-100 mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-br from-espresso-200 to-espresso-400 flex items-center justify-center">
                  <span className="font-display text-6xl text-espresso-600/30">
                    {member.name[0]}
                  </span>
                </div>
              </div>
              <h3 className="font-display text-xl text-espresso-950">
                {member.name}
              </h3>
              <p className="font-sans text-xs tracking-wide uppercase text-espresso-500 mt-0.5 mb-3">
                {member.role}
              </p>
              <p className="font-body text-sm text-espresso-500 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-espresso-100">
      <div className="page-container text-center">
        <h2 className="font-display text-4xl text-espresso-950 mb-6">
          Come and see for yourself
        </h2>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/virtual-tour" className="btn-primary">
            Virtual Tour <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/reservation" className="btn-outline">
            Reserve a Table
          </Link>
        </div>
      </div>
    </section>
  </>
);
