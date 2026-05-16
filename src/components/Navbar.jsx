import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Dumbbell, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const gyms = [
  { label: 'CVIČ SÁM – Martina Benku', href: '/gym/martina-benku' },
  { label: 'CVIČ SÁM – Šváby', href: '/gym/svaby' },
  { label: 'CVIČ SÁM – Hronská KE', href: '/gym/hronska-ke' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gymDropdown, setGymDropdown] = useState(false);
  const [mobileGymsOpen, setMobileGymsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setGymDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-secondary/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-white font-black text-xl tracking-tight">
              Cvič <span className="text-primary italic">Sám</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Domov */}
            <Link to="/" className="text-sm text-white/70 hover:text-white transition-colors font-medium">
              Domov
            </Link>

            {/* Ako to funguje */}
            <Link to="/ako-to-funguje" className="text-sm text-white/70 hover:text-white transition-colors font-medium">
              Ako to funguje
            </Link>

            {/* Naše fitká dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setGymDropdown(!gymDropdown)}
                className="flex items-center gap-1 text-sm text-white/70 hover:text-white transition-colors font-medium"
              >
                Naše fitká
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${gymDropdown ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {gymDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-3 w-64 bg-secondary/98 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl overflow-hidden"
                  >
                    {gyms.map((gym) => (
                      <Link
                        key={gym.href}
                        to={gym.href}
                        onClick={() => setGymDropdown(false)}
                        className="flex items-center px-5 py-3.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors font-medium border-b border-white/5 last:border-0"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3 flex-shrink-0" />
                        {gym.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* FAQ */}
            <Link to="/faq" className="text-sm text-white/70 hover:text-white transition-colors font-medium">
              FAQ
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/gym/martina-benku" className="px-5 py-2.5 bg-primary text-secondary font-bold text-sm rounded-md hover:bg-primary/90 transition-colors">
              REZERVOVAŤ
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white p-2">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-secondary/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block px-2 py-3 text-white/80 hover:text-white text-base font-medium border-b border-white/5">
                Domov
              </Link>
              <Link to="/ako-to-funguje" onClick={() => setMobileOpen(false)} className="block px-2 py-3 text-white/80 hover:text-white text-base font-medium border-b border-white/5">
                Ako to funguje
              </Link>

              {/* Mobile Gyms Accordion */}
              <div className="border-b border-white/5">
                <button
                  onClick={() => setMobileGymsOpen(!mobileGymsOpen)}
                  className="flex items-center justify-between w-full px-2 py-3 text-white/80 hover:text-white text-base font-medium"
                >
                  Naše fitká
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileGymsOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileGymsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 pb-2 space-y-1"
                    >
                      {gyms.map((gym) => (
                        <Link
                          key={gym.href}
                          to={gym.href}
                          onClick={() => { setMobileOpen(false); setMobileGymsOpen(false); }}
                          className="flex items-center gap-2 py-2.5 text-sm text-white/70 hover:text-white font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {gym.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/faq" onClick={() => setMobileOpen(false)} className="block px-2 py-3 text-white/80 hover:text-white text-base font-medium border-b border-white/5">
                FAQ
              </Link>

              <div className="pt-3">
                <Link to="/gym/martina-benku" onClick={() => setMobileOpen(false)} className="block w-full text-center px-5 py-3 bg-primary text-secondary font-bold text-sm rounded-md">
                  REZERVOVAŤ
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}