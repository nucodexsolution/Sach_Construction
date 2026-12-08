import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../config/site';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const useTransparent = isHome && !isScrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        useTransparent
          ? 'bg-transparent text-[#F7F6F2]'
          : 'bg-[#171B20]/95 text-[#F7F6F2] backdrop-blur-md border-b border-white/10 shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87832]"
        >
          <span className="font-heading text-lg font-bold tracking-tight text-[#F7F6F2] sm:text-xl">
            SACH <span className="text-[#E87832]">Construction</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#858B91]">
            Mastery · Nashik
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-[#E87832] ${
                  isActive ? 'text-[#E87832]' : 'text-[#F7F6F2]/90'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-[#E87832] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d46724] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Discuss Your Project
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center p-2 text-[#F7F6F2] hover:text-[#E87832] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87832] lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-[#171B20] lg:hidden"
          >
            <nav className="flex flex-col space-y-1 px-4 py-5" aria-label="Mobile navigation">
              {siteConfig.navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-white/5 text-[#E87832]'
                        : 'text-[#F7F6F2]/90 hover:bg-white/5 hover:text-[#E87832]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center justify-center bg-[#E87832] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d46724]"
              >
                Discuss Your Project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
