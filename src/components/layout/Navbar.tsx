import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../../lib/utils';
import { AnimatePresence, motion } from 'motion/react';
import { company } from '../../lib/siteData';

const navLinks = [
  { name: 'Air Conditioning', path: '/air-conditioning' },
  { name: 'Home Cinema', path: '/home-cinema' },
  { name: 'Technical', path: '/cctv-technical' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-charcoal/88 py-3 shadow-[0_10px_50px_rgba(0,0,0,0.24)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/35 via-black/10 to-transparent py-5'
      )}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="z-50 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/8 text-[13px] font-display font-bold uppercase tracking-[0.28em] text-white backdrop-blur-md">
            XG
          </div>
          <div className="leading-none">
            <span className="block font-display text-2xl font-bold tracking-tight text-white">Xtreme</span>
            <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-teal-light">Group</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'relative text-sm font-medium uppercase tracking-[0.22em] transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-teal-light after:transition-transform',
                location.pathname === link.path
                  ? 'text-teal-light after:scale-x-100'
                  : 'text-white/80 hover:text-white hover:after:scale-x-100'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-full border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-teal-light"
          >
            <span>Request Quote</span>
          </Link>
        </nav>

        <button
          className="md:hidden text-white z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 top-0 z-40 flex h-screen w-full flex-col bg-charcoal px-6 pb-6 pt-24"
          >
            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="font-display text-2xl text-white/90 transition-colors hover:text-teal-light"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-4 pt-8">
                <Link
                  to="/contact"
                  className="w-full rounded-full bg-teal py-4 text-center text-lg font-medium text-white"
                >
                  Request a Quote
                </Link>
                <a
                  href={company.phoneHref}
                  className="flex items-center justify-center space-x-2 py-4 text-white/80"
                >
                  <Phone size={20} />
                  <span>{company.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
