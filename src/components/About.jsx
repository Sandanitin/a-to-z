/* eslint-disable react/prop-types */
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineShieldCheck, HiOutlineSparkles } from 'react-icons/hi';

function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      if (start === end) return;

      let totalDuration = 2000;
      let incrementTime = Math.max(Math.floor(totalDuration / end), 30);
      
      let timer = setInterval(() => {
        start += Math.ceil(end / (totalDuration / incrementTime));
        if (start >= end) {
          clearInterval(timer);
          setDisplayValue(end);
        } else {
          setDisplayValue(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl font-extrabold text-secondary">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function About() {
  const cards = [
    {
      icon: <HiOutlineShieldCheck className="w-8 h-8 text-primary" />,
      title: 'Our Mission',
      desc: 'To deliver superior, safe, and custom-tailored sanitation and cleaning solutions that exceed consumer standards.',
    },
    {
      icon: <HiOutlineLightBulb className="w-8 h-8 text-primary" />,
      title: 'Our Vision',
      desc: 'To become the gold standard of professional facility management and disinfection services across Hyderabad.',
    },
    {
      icon: <HiOutlineSparkles className="w-8 h-8 text-primary" />,
      title: 'Our Values',
      desc: 'Integrity, transparency, top-tier workmanship, eco-safe operations, and unconditional customer delight.',
    },
  ];

  const stats = [
    { value: '500', suffix: '+', label: 'Happy Customers' },
    { value: '10', suffix: '+', label: 'Professional Services' },
    { value: '5', suffix: '+', label: 'Years Experience' },
    { value: '100', suffix: '%', label: 'Customer Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background Shapes */}
      <div className="blob bg-primary w-96 h-96 -top-20 -left-20 animate-float" />
      <div className="blob bg-secondary w-96 h-96 -bottom-20 -right-20 animate-float" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/images/about_us_cleaners.png"
                alt="PVP Professional Services Team"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-40" />
            </div>
            
            {/* Experience highlight overlay */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-secondary p-6 rounded-xl shadow-xl flex items-center space-x-4 border-2 border-white max-w-xs">
              <div className="text-4xl font-black">5+</div>
              <div className="text-xs font-bold uppercase tracking-wider leading-tight">
                Years of Unmatched Excellence
              </div>
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
                About PVP Professional Services
              </h2>
              <div className="h-1 w-20 bg-primary mt-3 rounded-full" />
            </div>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              PVP Professional Services provides trusted and professional cleaning and maintenance solutions
              for homes, offices, apartments, and commercial spaces. We focus on quality, safety, and
              customer satisfaction while delivering quick and reliable services.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="bg-white p-5 rounded-xl shadow-premium border border-gray-100 hover:shadow-premium-hover transition-all duration-300 flex flex-col items-start"
                >
                  <div className="p-3 bg-secondary-light rounded-lg mb-4">
                    {card.icon}
                  </div>
                  <h3 className="font-bold text-secondary text-base mb-2">{card.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Animated Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-gray-200">
              {stats.map((stat, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="flex justify-center md:justify-start items-baseline">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
