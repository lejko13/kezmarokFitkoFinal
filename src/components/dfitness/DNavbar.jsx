import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Domov', href: '/', isRoute: true },
  { label: 'O nás', href: '/o-nas', isRoute: true },
  { label: 'Členstvá', href: '/clenstvo', isRoute: true },
  { label: 'Tréningy', href: '/treningy', isRoute: true },
  { label: 'Galéria', href: '/galeria', isRoute: true },
  { label: 'FAQ', href: '/faq', isRoute: true, highlight: true },
  { label: 'Kontakt', href: '/kontakt', isRoute: true },
];

export default function DNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.8)]' : 'bg-black/60 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/#home" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="https://media.base44.com/images/public/69f5d827c5ce0133f44af216/399f3d885_Snimkaobrazovky2026-05-14o213309.png"
              alt="D-Fitness"
              className="h-9 w-auto object-contain"
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => {
              const isActive = location.pathname === link.href;
              const baseClass = "text-sm font-medium tracking-wide transition-all duration-200";
              const activeClass = isActive ? "text-primary" : "text-white/60 hover:text-white";
              const highlightClass = link.highlight && !isActive
                ? "px-3 py-1 rounded border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary/70 hover:shadow-[0_0_12px_rgba(180,30,20,0.35)]"
                : "";
              return link.isRoute ? (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`${baseClass} ${highlightClass || activeClass}`}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className={`${baseClass} ${highlightClass || activeClass}`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/clenstvo"
              className="px-5 py-2.5 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/80 transition-all hover:shadow-[0_0_20px_rgba(180,30,20,0.5)]"
            >
              Získať prístup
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
            className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-1">
              {navLinks.map(link => {
                const isActive = location.pathname === link.href;
                const cls = `block px-2 py-3 text-base font-medium border-b border-white/5 transition-colors ${
                  isActive ? 'text-primary' : link.highlight ? 'text-primary/80 hover:text-primary' : 'text-white/70 hover:text-white'
                }`;
                return link.isRoute ? (
                  <Link key={link.href} to={link.href} onClick={() => setMobileOpen(false)} className={cls}>
                    {link.label}{link.highlight && !isActive ? ' ↗' : ''}
                  </Link>
                ) : (
                  <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className={cls}>
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-4">
                <Link
                  to="/clenstvo"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-5 py-3 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded"
                >
                  Získať prístup
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}