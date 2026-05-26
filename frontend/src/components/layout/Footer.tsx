import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export const Footer = () => (
  <footer className="bg-espresso-950 text-cream-200/60">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-full bg-espresso-400/20 border border-espresso-400/30 flex items-center justify-center">
              <Coffee className="w-4 h-4 text-espresso-300" />
            </div>
            <div>
              <span className="font-display text-xl font-semibold text-cream-50">Aromo</span>
              <span className="block font-sans text-[10px] text-espresso-400 tracking-[0.3em] uppercase -mt-0.5">Coffee House</span>
            </div>
          </div>
          <p className="font-body text-sm leading-relaxed text-cream-200/50 max-w-xs">
            A sanctuary for those who believe coffee is more than a drink — it's a ritual, a story, a moment in time.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="w-8 h-8 border border-espresso-700 flex items-center justify-center hover:border-espresso-400 hover:text-cream-100 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Facebook" className="w-8 h-8 border border-espresso-700 flex items-center justify-center hover:border-espresso-400 hover:text-cream-100 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-espresso-400 mb-6">Explore</h4>
          <ul className="space-y-3">
            {[['/', 'Home'], ['/menu', 'Our Menu'], ['/virtual-tour', 'Virtual Tour'], ['/gallery', 'Gallery'], ['/about', 'Our Story'], ['/reservation', 'Reservations']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="font-sans text-sm hover:text-cream-100 transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-espresso-400 mb-6">Hours</h4>
          <ul className="space-y-2 font-sans text-sm">
            <li className="flex justify-between gap-4"><span>Mon – Fri</span><span className="text-cream-100">7am – 9pm</span></li>
            <li className="flex justify-between gap-4"><span>Saturday</span><span className="text-cream-100">8am – 10pm</span></li>
            <li className="flex justify-between gap-4"><span>Sunday</span><span className="text-cream-100">9am – 8pm</span></li>
          </ul>
          <div className="mt-6 pt-6 border-t border-espresso-800/50">
            <p className="text-xs font-sans text-espresso-500">Last order 30 min before close</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-espresso-400 mb-6">Find Us</h4>
          <ul className="space-y-4 font-sans text-sm">
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-espresso-500 shrink-0 mt-0.5" />
              <span>24 Roaster's Lane<br />Bole District, Addis Ababa</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-espresso-500 shrink-0 mt-0.5" />
              <a href="tel:+251911000000" className="hover:text-cream-100 transition-colors">+251 911 000 000</a>
            </li>
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-espresso-500 shrink-0 mt-0.5" />
              <a href="mailto:hello@aromocoffee.com" className="hover:text-cream-100 transition-colors">hello@aromocoffee.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-8 border-t border-espresso-900 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-sans text-xs text-espresso-600">© {new Date().getFullYear()} Aromo Coffee House. All rights reserved.</p>
        <p className="font-sans text-xs text-espresso-600">Crafted with care · Sourced with purpose</p>
      </div>
    </div>
  </footer>
);
