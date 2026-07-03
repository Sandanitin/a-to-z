import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [navScroll, setNavScroll] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavScroll(true);
      } else {
        setNavScroll(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'Services', target: 'services' },
    { name: 'About', target: 'about' },
    { name: 'Why Choose Us', target: 'why-choose-us' },
    { name: 'Contact', target: 'contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          navScroll
            ? 'bg-secondary shadow-premium py-4 backdrop-blur-md'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-pointer">
              <Link to="home" smooth={true} duration={500} offset={-80}>
                <div className="flex items-center space-x-2">
                  <div className="bg-primary text-secondary font-black px-3 py-1.5 rounded-lg text-xl shadow-md">
                    PVP
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-lg tracking-wide leading-tight">
                      Professional
                    </span>
                    <span className="text-primary text-xs font-semibold uppercase tracking-widest leading-none">
                      Services
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.target}
                  to={link.target}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={600}
                  activeClass="text-primary font-bold after:scale-x-100"
                  className="relative text-white hover:text-primary font-medium tracking-wide transition-colors cursor-pointer py-2 text-sm after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="contact"
                smooth={true}
                offset={-80}
                duration={600}
                className="bg-primary hover:bg-primary-hover text-secondary font-bold px-5 py-2.5 rounded-full shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-sm"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:text-primary p-2 focus:outline-none"
              >
                {mobileMenuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[76px] left-0 w-full bg-secondary-dark z-40 border-t border-gray-800 shadow-premium"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.target}
                  to={link.target}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={600}
                  activeClass="text-primary font-bold bg-secondary/50"
                  className="block px-4 py-3 rounded-lg text-white hover:text-primary hover:bg-secondary/30 transition-all font-medium cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="contact"
                smooth={true}
                offset={-80}
                duration={600}
                className="block text-center bg-primary hover:bg-primary-hover text-secondary font-bold py-3 rounded-lg shadow-lg cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
