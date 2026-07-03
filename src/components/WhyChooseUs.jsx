import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineLightningBolt, HiOutlineCurrencyDollar, HiOutlineUsers, 
  HiOutlineChip, HiOutlineEmojiHappy, HiOutlineCheckCircle, 
  HiOutlinePhone, HiOutlineShieldCheck 
} from 'react-icons/hi';

export default function WhyChooseUs() {
  const points = [
    {
      title: 'Quick Response',
      desc: 'We value your time. Our response team acts instantly to book and dispatch services.',
      icon: <HiOutlineLightningBolt className="w-6 h-6 text-secondary" />,
      alignLeft: true,
    },
    {
      title: 'Affordable Pricing',
      desc: 'Top-tier services at transparent, budget-friendly rates with zero hidden charges.',
      icon: <HiOutlineCurrencyDollar className="w-6 h-6 text-secondary" />,
      alignLeft: false,
    },
    {
      title: 'Experienced Staff',
      desc: 'Our staff are certified, background-verified professionals who excel at their jobs.',
      icon: <HiOutlineUsers className="w-6 h-6 text-secondary" />,
      alignLeft: true,
    },
    {
      title: 'Latest Equipment',
      desc: 'We utilize advanced machines and tools to achieve flawless cleaning and treatment.',
      icon: <HiOutlineChip className="w-6 h-6 text-secondary" />,
      alignLeft: false,
    },
    {
      title: '100% Satisfaction',
      desc: 'Customer happiness is our ultimate priority. We ensure complete service excellence.',
      icon: <HiOutlineEmojiHappy className="w-6 h-6 text-secondary" />,
      alignLeft: true,
    },
    {
      title: 'Reliable Service',
      desc: 'Highly professional, disciplined, and punctual service at every visit.',
      icon: <HiOutlineCheckCircle className="w-6 h-6 text-secondary" />,
      alignLeft: false,
    },
    {
      title: 'Emergency Support',
      desc: 'Available to assist you in resolving cleaning or pest emergencies round the clock.',
      icon: <HiOutlinePhone className="w-6 h-6 text-secondary" />,
      alignLeft: true,
    },
    {
      title: 'Eco-Friendly Chemicals',
      desc: 'We prioritize health and use non-toxic, pet-friendly, and eco-certified chemicals.',
      icon: <HiOutlineShieldCheck className="w-6 h-6 text-secondary" />,
      alignLeft: false,
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-secondary text-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="blob bg-primary w-96 h-96 top-1/4 -right-20 opacity-10 animate-float" />
      <div className="blob bg-white w-96 h-96 bottom-1/4 -left-20 opacity-5 animate-float" style={{ animationDelay: '4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Setting the Benchmark for Quality
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: point.alignLeft ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-start space-x-4 bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="p-3 bg-primary text-secondary rounded-xl flex-shrink-0">
                {point.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-1">{point.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{point.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
