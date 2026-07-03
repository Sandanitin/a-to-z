import React from 'react';
import { Link } from 'react-scroll';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', target: 'home' },
    { name: 'Services', target: 'services' },
    { name: 'About', target: 'about' },
    { name: 'Why Choose Us', target: 'why-choose-us' },
    { name: 'Contact', target: 'contact' },
  ];

  const mainServices = [
    'Pest Control',
    'Deep Cleaning',
    'Bathrooms Cleaning',
    'Water Tank Cleaning',
    'AC Services',
    'Painting',
  ];

  return (
    <footer className="bg-secondary-dark text-white pt-16 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary text-secondary font-black px-3 py-1.5 rounded-lg text-xl">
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
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Hyderabad&apos;s premier cleaning, pest control, and sanitization provider. Delivering pristine and germ-free surroundings for homes and businesses.
            </p>
            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary hover:text-secondary flex items-center justify-center text-white transition-all"
              >
                <FaFacebookF className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary hover:text-secondary flex items-center justify-center text-white transition-all"
              >
                <FaInstagram className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://wa.me/919493709757"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary hover:text-secondary flex items-center justify-center text-white transition-all"
              >
                <FaWhatsapp className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h3 className="text-sm font-extrabold uppercase text-primary tracking-widest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.target}
                    smooth={true}
                    offset={-80}
                    duration={600}
                    className="text-xs sm:text-sm text-gray-400 hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div>
            <h3 className="text-sm font-extrabold uppercase text-primary tracking-widest mb-4">
              Our Services
            </h3>
            <ul className="space-y-2">
              {mainServices.map((srv, idx) => (
                <li key={idx}>
                  <a
                    href="#services"
                    className="text-xs sm:text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {srv}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours & Contact Col */}
          <div>
            <h3 className="text-sm font-extrabold uppercase text-primary tracking-widest mb-4">
              Working Hours
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-gray-400">
              <div>
                <p className="font-bold text-white">Monday - Sunday</p>
                <p>8:00 AM - 8:00 PM</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <p className="font-bold text-white">Need Support?</p>
                <p className="text-primary font-bold">9493709757</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/5 text-center flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-400">
          <p>&copy; 2026 PVP Professional Services. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0">
            Designed for PVP Professional Services, Hyderabad
          </p>
        </div>

      </div>
    </footer>
  );
}
