import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      question: 'How do I book?',
      answer: 'You can book our services easily by filling out the online Contact / Booking form on our website. Alternatively, you can directly call us at 9493709757 or 7013490164, or send us a message on WhatsApp for instant assistance.',
    },
    {
      question: 'Do you provide same-day service?',
      answer: 'Yes! Subject to the availability of our professional crews in your area, we provide same-day urgent services for deep cleaning, sanitization, and pest control in Hyderabad. Contact us early in the morning to book same-day slots.',
    },
    {
      question: 'Which areas do you serve?',
      answer: 'We provide our premium cleaning and maintenance services across all major residential and commercial areas of Hyderabad, Telangana, including Hitech City, Gachibowli, Madhapur, Kondapur, Jubilee Hills, Banjara Hills, Kukatpally, and more.',
    },
    {
      question: 'Are chemicals safe?',
      answer: 'Absolutely. Safety is our number one priority. We use high-quality, government-approved, non-toxic, and eco-certified chemicals. Our pest control and disinfection solutions are safe for children, elderly residents, and pets.',
    },
    {
      question: 'How much does it cost?',
      answer: 'Our pricing is highly transparent and affordable. The exact cost depends on the type of service, scope of work, and size of the premises (e.g. 1BHK, 2BHK, commercial square footage). Get in touch with us to receive a free, personalized quote.',
    },
  ];

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-bold text-secondary text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-secondary"
                  >
                    <HiChevronDown className="w-6 h-6" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-6 pt-0 text-gray-500 text-sm sm:text-base border-t border-gray-100 leading-relaxed bg-white">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
