import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

export default function Hero() {
  const slides = [
    {
      id: 1,
      image: '/images/hero_pest_control.png',
      title: 'Professional Pest Control Services',
      subtitle: 'Quick • Fast • Reliable',
      buttonText: 'Book Service',
      target: 'contact',
    },
    {
      id: 2,
      image: '/images/hero_home_cleaning.png',
      title: 'Complete Home Cleaning',
      subtitle: 'Deep Cleaning for Homes and Offices',
      buttonText: 'Get Quote',
      target: 'contact',
    },
    {
      id: 3,
      image: '/images/hero_commercial_cleaning.png',
      title: 'Commercial Cleaning Experts',
      subtitle: 'Affordable, Professional & Trusted',
      buttonText: 'Call Now',
      target: 'contact',
      isCall: true,
    },
  ];

  return (
    <section id="home" className="relative h-screen w-full bg-secondary-dark overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative h-full w-full">
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[4000ms] ease-out"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-dark/95 via-secondary-dark/80 to-transparent" />

            {/* Content Container */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-3xl text-left">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <span className="inline-block bg-primary text-secondary font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                      Top-Rated Cleaning & Maintenance
                    </span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-4xl sm:text-6xl font-black text-white leading-tight mb-4 font-sans"
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg sm:text-2xl text-gray-200 mb-8 font-medium italic"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-wrap gap-4"
                  >
                    {slide.isCall ? (
                      <a
                        href="tel:9493709757"
                        className="bg-primary hover:bg-primary-hover text-secondary font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-all transform hover:-translate-y-1 hover:shadow-premium duration-300"
                      >
                        {slide.buttonText}
                      </a>
                    ) : (
                      <Link
                        to={slide.target}
                        smooth={true}
                        offset={-80}
                        duration={600}
                        className="bg-primary hover:bg-primary-hover text-secondary font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-all transform hover:-translate-y-1 hover:shadow-premium cursor-pointer duration-300"
                      >
                        {slide.buttonText}
                      </Link>
                    )}
                    <Link
                      to="services"
                      smooth={true}
                      offset={-80}
                      duration={600}
                      className="bg-white/10 hover:bg-white/20 text-white font-semibold text-base px-8 py-3.5 rounded-full border border-white/20 backdrop-blur-sm transition-all transform hover:-translate-y-1 cursor-pointer duration-300"
                    >
                      Explore Services
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
