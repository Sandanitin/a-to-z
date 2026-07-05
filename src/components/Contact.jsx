import React, { useState } from 'react';
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi';
import { toast } from 'react-hot-toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const services = [
    'Pest Control',
    'Bathrooms Cleaning',
    'Glass Cleaning',
    'Water Tank Cleaning',
    'AC Services',
    'Painting',
    'Electrician',
    'Commercial House Cleaning',
    'Office Cleaning',
    'Deep Cleaning',
    'Sanitization',
    'Apartment Cleaning',
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      toast.error('Please fill in Name, Phone, and Service.');
      return;
    }
    
    // Simulate API request
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Submitting booking inquiry...',
        success: 'Thank you! We will contact you shortly.',
        error: 'Submission failed. Please try again.',
      }
    ).then(() => {
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: '',
      });
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            Book Our Service Today
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Info Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-premium border border-gray-100 flex items-center space-x-4">
            <div className="p-4 bg-primary/20 text-secondary rounded-xl">
              <HiOutlinePhone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Phone Numbers</h4>
              <div className="flex flex-col mt-1 font-bold text-secondary text-sm sm:text-base">
                <a href="tel:9493709757" className="hover:text-accent transition-colors">9493709757</a>
                <a href="tel:7013490164" className="hover:text-accent transition-colors">7013490164</a>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-premium border border-gray-100 flex items-center space-x-4">
            <div className="p-4 bg-primary/20 text-secondary rounded-xl">
              <HiOutlineMail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Email Address</h4>
              <a
                href="mailto:info@pvpprofessionalservices.com"
                className="block mt-1 font-bold text-secondary text-sm sm:text-base hover:text-accent transition-colors"
              >
                info@pvpprofessionalservices.com
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-premium border border-gray-100 flex items-center space-x-4">
            <div className="p-4 bg-primary/20 text-secondary rounded-xl">
              <HiOutlineLocationMarker className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">Our Location</h4>
              <p className="mt-1 font-bold text-secondary text-sm sm:text-base">
                Madhurawada, Visakhapatnam, Andhra Pradesh - 530048
              </p>
            </div>
          </div>
        </div>

        {/* Content Columns: Map & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Section */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-premium border border-gray-200 h-[400px] lg:h-auto min-h-[350px]">
            <iframe
              title="PVP A TO Z SERVICES Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30432.551608240425!2d83.3330366!3d17.8016421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39589d97a06a25%3A0x63351f33cc2651b5!2sMadhurawada%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1720160000000!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Booking Form Section */}
          <div className="lg:col-span-6 bg-white p-8 rounded-2xl shadow-premium border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">Request A Free Quote</h3>
              <p className="text-xs text-gray-400 mb-6">
                Tell us about your requirements, and our team will get in touch with you shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-secondary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-secondary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Select Service *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-secondary bg-white"
                  >
                    <option value="" disabled>Choose a service</option>
                    {services.map((srv, idx) => (
                      <option key={idx} value={srv}>{srv}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about the service required (e.g. villa size, areas to clean)"
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-secondary resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-secondary font-bold py-3 rounded-lg shadow-lg hover:shadow-premium hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wider"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
