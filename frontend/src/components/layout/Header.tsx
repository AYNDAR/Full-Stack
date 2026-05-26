import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Coffee } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/virtual-tour', label: 'Virtual Tour' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const isTransparent = isHome && !scrolled;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isTransparent ? 'bg-transparent' : 'bg-espresso-950/97 backdrop-blur-sm shadow-xl shadow-espresso-950/20'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-espresso-400/20 border border-espresso-400/30 flex items-center justify-center group-hover:bg-espresso-400/30 transition-colors">
              <Coffee className="w-4 h-4 text-espresso-300" />
            </div>
            <div>
              <span className="font-display text-xl font-semibold text-cream-50 tracking-wide">Aromo</span>
              <span className="block font-sans text-[10px] text-espresso-400 tracking-[0.3em] uppercase -mt-0.5">Coffee House</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `font-sans text-sm tracking-wider uppercase transition-colors duration-200 ${
                    isActive
                      ? 'text-espresso-300'
                      : 'text-cream-200/70 hover:text-cream-100'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link to="/reservation" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-espresso-500 hover:bg-espresso-400 text-white font-sans text-sm tracking-wider uppercase transition-colors">
              Reserve
            </Link>
            <Link to="/menu" className="relative p-2 text-cream-200/70 hover:text-cream-100 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-espresso-400 text-white rounded-full text-[10px] flex items-center justify-center font-sans font-semibold">
                  {count}
                </span>
              )}
            </Link>
            <button
              className="md:hidden p-2 text-cream-200 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="bg-espresso-950 border-t border-espresso-800/50 px-6 py-6 space-y-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `block py-3 font-sans text-sm tracking-wider uppercase border-b border-espresso-800/30 ${
                  isActive ? 'text-espresso-300' : 'text-cream-200/70'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/reservation" className="block mt-4 py-3 text-center bg-espresso-500 text-white font-sans text-sm tracking-wider uppercase">
            Reserve a Table
          </Link>
        </div>
      </div>
    </header>
  );
};
