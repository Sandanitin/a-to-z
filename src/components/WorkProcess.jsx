import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineSearch, HiOutlineThumbUp } from 'react-icons/hi';
import { FaWrench } from 'react-icons/fa';

export default function WorkProcess() {
  const steps = [
    {
      step: 'Step 1',
      title: 'Book Service',
      desc: 'Fill out our contact form, select your desired cleaning or pest control service, and choose a time that fits your schedule.',
      icon: <HiOutlineCalendar className="w-8 h-8 text-secondary" />,
    },
    {
      step: 'Step 2',
      title: 'Inspection',
      desc: 'Our experts visit your premises to inspect the area, estimate work scope, and determine the optimal materials & chemicals.',
      icon: <HiOutlineSearch className="w-8 h-8 text-secondary" />,
    },
    {
      step: 'Step 3',
      title: 'Service Execution',
      desc: 'Certified professionals arrive on site with advanced machinery to perform deep cleaning and precision sanitization.',
      icon: <FaWrench className="w-8 h-8 text-secondary" />,
    },
    {
      step: 'Step 4',
      title: 'Customer Satisfaction',
      desc: 'We carry out a post-service checklist together, making sure you are absolutely thrilled with our professional outcome.',
      icon: <HiOutlineThumbUp className="w-8 h-8 text-secondary" />,
    },
  ];

  return (
    <section id="work-process" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            Our Work Process
          </h2>
          <p className="text-gray-500 mt-4 text-base sm:text-lg">
            A simple, transparent, and seamless experience from booking to delivery.
          </p>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line for large screens */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-secondary via-primary to-accent h-full rounded-full" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="flex flex-col lg:flex-row items-center relative">
                  
                  {/* Left Column (Empty or Content) */}
                  <div className={`w-full lg:w-1/2 ${isEven ? 'lg:pr-16 lg:text-right' : 'lg:order-2 lg:pl-16'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="bg-white p-8 rounded-2xl shadow-premium border border-gray-100 relative hover:shadow-premium-hover transition-shadow"
                    >
                      <span className="inline-block px-3 py-1 bg-primary text-secondary font-extrabold text-xs uppercase rounded-full mb-3 tracking-widest">
                        {step.step}
                      </span>
                      <h3 className="text-xl font-bold text-secondary mb-2">{step.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                    </motion.div>
                  </div>

                  {/* Icon Circle on the vertical line */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-primary border-4 border-white flex items-center justify-center shadow-lg z-10 hidden lg:flex">
                    {step.icon}
                  </div>

                  {/* Right Column (Empty or Content) */}
                  <div className={`w-full lg:w-1/2 ${isEven ? 'lg:order-2' : 'lg:pr-16'}`} />

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
