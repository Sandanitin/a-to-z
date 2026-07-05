import React from 'react';
import { motion } from 'framer-motion';
import { 
  GiBugNet, GiBathtub, GiWindow, GiWaterGallon, GiPaintBrush 
} from 'react-icons/gi';
import { 
  FaBolt, FaHome, FaBriefcase, FaSoap, FaShieldVirus, FaBuilding, FaSnowflake
} from 'react-icons/fa';

export default function Services() {
  const servicesList = [
    {
      title: 'Pest Control',
      icon: <GiBugNet className="w-6 h-6 text-secondary" />,
      image: '/images/service_pest_control.png',
      description: 'Comprehensive eradication of termites, rodents, bed bugs, cockroaches, and mosquitoes safely.',
    },
    {
      title: 'Bathrooms Cleaning',
      icon: <GiBathtub className="w-6 h-6 text-secondary" />,
      image: '/images/service_bathroom_cleaning.png',
      description: 'Deep disinfection, stain removal, scaling cleanup, and high-shine polishing of bath fittings.',
    },
    {
      title: 'Glass Cleaning',
      icon: <GiWindow className="w-6 h-6 text-secondary" />,
      image: '/images/service_glass_cleaning.png',
      description: 'Streak-free window, partition, facade, and high-level glass surface washing.',
    },
    {
      title: 'Water Tank Cleaning',
      icon: <GiWaterGallon className="w-6 h-6 text-secondary" />,
      image: '/images/service_water_tank_cleaning.png',
      description: 'Multi-stage sanitization, sludge extraction, wall scrubbing, and vacuuming of water tanks.',
    },
    {
      title: 'AC Services',
      icon: <FaSnowflake className="w-6 h-6 text-secondary" />,
      image: '/images/service_ac_repair.png',
      description: 'Filter cleaning, gas topping, breakdown diagnostic, and regular maintenance for splits and windows.',
    },
    {
      title: 'Painting',
      icon: <GiPaintBrush className="w-6 h-6 text-secondary" />,
      image: '/images/service_painting.png',
      description: 'Premium interior and exterior wall coating, textures, waterproofing, and touchup jobs.',
    },
    {
      title: 'Electrician',
      icon: <FaBolt className="w-6 h-6 text-secondary" />,
      image: '/images/service_electrician.png',
      description: 'Professional wiring, appliance setup, lightings, board replacements, and safety audits.',
    },
    {
      title: 'Commercial House Cleaning',
      icon: <FaBuilding className="w-6 h-6 text-secondary" />,
      image: '/images/service_commercial_cleaning.png',
      description: 'Large-scale properties, societies, guest houses, and shared estate cleaning.',
    },
    {
      title: 'Office Cleaning',
      icon: <FaBriefcase className="w-6 h-6 text-secondary" />,
      image: '/images/service_office_cleaning.png',
      description: 'Corporate workstation sanitization, carpet washing, and custom daily cleaning schedules.',
    },
    {
      title: 'Deep Cleaning',
      icon: <FaSoap className="w-6 h-6 text-secondary" />,
      image: '/images/service_deep_cleaning.png',
      description: 'Top-to-bottom dusting, floor buffing, vacuuming, and removal of grease and dirt.',
    },
    {
      title: 'Sanitization',
      icon: <FaShieldVirus className="w-6 h-6 text-secondary" />,
      image: '/images/service_sanitization.png',
      description: 'Medical-grade disinfectant fogging and surface sanitizing against viruses and bacteria.',
    },
    {
      title: 'Apartment Cleaning',
      icon: <FaHome className="w-6 h-6 text-secondary" />,
      image: '/images/service_apartment_cleaning.png',
      description: 'Full-service apartment moving cleaning, kitchen cleanup, and periodic vacuum sweeps.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            Our Premium Services
          </h2>
          <p className="text-gray-500 mt-4 text-base sm:text-lg">
            We provide a wide array of specialized cleaning, disinfection, and maintenance solutions to keep your spaces immaculate.
          </p>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-8">
          {servicesList.map((service, index) => (
            <motion.a
              key={index}
              href={`https://wa.me/919493709757?text=Hello%20PVP%20A%20TO%20Z%20SERVICES,%20I%20would%20like%20to%20inquire%20about%20the%20${encodeURIComponent(service.title)}%20service.`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-hover border border-gray-100 transition-all duration-300 flex flex-col h-full group cursor-pointer decoration-transparent"
            >
              {/* Image Container with Zoom */}
              <div className="relative h-28 sm:h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-secondary/20" />
                <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-primary text-secondary p-1.5 sm:p-3 rounded-lg sm:rounded-xl shadow-lg border border-white">
                  {service.icon}
                </div>
              </div>

              {/* Text Info */}
              <div className="p-3 sm:p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-lg font-bold text-secondary mb-1 sm:mb-2 group-hover:text-primary-hover transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                    {service.description}
                  </p>
                </div>
                <div className="pt-1 sm:pt-2">
                  <div
                    className="text-xs font-extrabold text-secondary group-hover:text-accent uppercase tracking-widest flex items-center space-x-1.5 transition-colors"
                  >
                    <span>Inquire Now</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
