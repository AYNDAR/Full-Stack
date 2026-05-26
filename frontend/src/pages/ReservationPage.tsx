import { ReservationForm } from '../components/reservation/ReservationForm';
import { Calendar, Users, Clock, Star } from 'lucide-react';

const perks = [
  { icon: Calendar, title: 'Flexible Booking', desc: 'Book up to 90 days in advance. Change or cancel any time before 24h.' },
  { icon: Users, title: 'Groups Welcome', desc: 'We accommodate groups of up to 20. Contact us for private events.' },
  { icon: Clock, title: 'Confirmed Fast', desc: 'Email confirmation within 30 minutes during business hours.' },
  { icon: Star, title: 'Special Occasions', desc: 'Note any celebration in your request — we\'ll make it memorable.' },
];

export const ReservationPage = () => (
  <>
    <div className="page-hero">
      <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=80" alt="Reserve" className="page-hero-bg object-cover" />
      <div className="page-hero-overlay" />
      <div className="relative page-container text-center">
        <span className="section-label text-espresso-400">Join Us</span>
        <h1 className="font-display text-6xl md:text-7xl text-cream-50 font-medium">Reserve a Table</h1>
        <p className="font-body text-cream-200/60 mt-6 max-w-md mx-auto leading-relaxed">
          Secure your spot for an unforgettable coffee experience.
        </p>
      </div>
    </div>

    <section className="py-28 bg-cream-50">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <span className="section-label">Booking Details</span>
            <h2 className="section-heading mb-10">Make a Reservation</h2>
            <ReservationForm />
          </div>

          {/* Info sidebar */}
          <div className="lg:col-span-2">
            <span className="section-label">Good to Know</span>
            <h3 className="font-display text-2xl text-espresso-950 mb-8">What to Expect</h3>
            <div className="space-y-6">
              {perks.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-9 h-9 border border-espresso-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-espresso-500" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-medium text-espresso-900 mb-1">{title}</h4>
                    <p className="font-sans text-sm text-espresso-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-espresso-950 text-cream-200">
              <h4 className="font-display text-lg text-cream-50 mb-2">Need something more?</h4>
              <p className="font-sans text-sm text-espresso-400 leading-relaxed mb-4">
                For private events, corporate bookings, or groups over 10 — email us directly.
              </p>
              <a href="mailto:events@aromocoffee.com" className="font-sans text-sm text-espresso-300 underline underline-offset-4 hover:text-cream-100 transition-colors">
                events@aromocoffee.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);
