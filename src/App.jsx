import React from 'react';
import { Toaster } from 'react-hot-toast';

// Import components
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import WorkProcess from './components/WorkProcess';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';

function App() {
  return (
    <div className="relative min-h-screen bg-white">
      {/* Loading Screen Overlay */}
      <LoadingScreen />

      {/* Global Notifications Container */}
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header / Navigation */}
      <Navbar />

      {/* Hero Slider */}
      <Hero />

      {/* Main Content Sections */}
      <main>
        {/* Services Section */}
        <Services />

        {/* About Section */}
        <About />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Work Process Timeline Section */}
        <WorkProcess />

        {/* Testimonials Review Slider */}
        <Testimonials />

        {/* FAQ Accordions */}
        <FAQ />

        {/* Contact Info and Form */}
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Call, WhatsApp, Scroll to Top Widgets */}
      <FloatingWidgets />
    </div>
  );
}

export default App;
