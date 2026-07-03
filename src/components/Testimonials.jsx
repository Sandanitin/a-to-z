import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Ramesh Kumar',
      role: 'Homeowner, Madhapur',
      rating: 5,
      comment: 'Excellent service. Very professional team. They cleaned every nook and corner of my house thoroughly. The pest control service was highly effective!',
    },
    {
      name: 'Sneha Reddy',
      role: 'Apartment Owner, Gachibowli',
      rating: 5,
      comment: 'I booked the bathroom deep cleaning and glass cleaning. The workers arrived on time and did an outstanding job. The fittings look brand new.',
    },
    {
      name: 'Vikram Malhotra',
      role: 'Office Manager, Hitech City',
      rating: 5,
      comment: 'PVP Professional Services handles our daily office disinfection and deep cleaning. Their crew is disciplined, polite, and very detailed-oriented.',
    },
    {
      name: 'Anitha Rao',
      role: 'Villa Resident, Jubilee Hills',
      rating: 5,
      comment: 'Highly impressed with their water tank cleaning and sanitization. They used multi-stage scrubbing and vacuuming. Highly recommended for premium service!',
    },
    {
      name: 'Karan Sharma',
      role: 'Restaurateur, Banjara Hills',
      rating: 5,
      comment: 'We had a severe cockroach issue in our kitchen. PVP did an intensive pest control treatment. We haven\'t seen a single bug since then. Fantastic!',
    },
    {
      name: 'Divya Nair',
      role: 'Flat Owner, Kondapur',
      rating: 5,
      comment: 'Professional staff and excellent response time. They handled the painting and deep cleaning work for my new apartment flawlessly. Truly reliable.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            What Our Customers Say
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Swiper Slider */}
        <div className="pb-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="w-full"
          >
            {reviews.map((rev, idx) => (
              <SwiperSlide key={idx} className="h-auto py-4">
                <div className="bg-white p-8 rounded-2xl shadow-premium border border-gray-100 flex flex-col justify-between h-full relative group hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors">
                    <FaQuoteLeft className="w-10 h-10" />
                  </div>

                  <div>
                    {/* Stars */}
                    <div className="flex space-x-1 mb-4">
                      {[...Array(rev.rating)].map((_, i) => (
                        <FaStar key={i} className="text-primary w-4.5 h-4.5" />
                      ))}
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-secondary-light text-secondary font-black flex items-center justify-center text-sm shadow-inner uppercase">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-secondary">{rev.name}</h4>
                      <p className="text-xs text-gray-400 font-medium">{rev.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
