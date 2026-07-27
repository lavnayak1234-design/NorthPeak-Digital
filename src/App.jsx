import React from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import TrustedBy from './sections/TrustedBy';
import Services from './sections/Services';
import WhyUs from './sections/WhyUs';
import Portfolio from './sections/Portfolio';
import Process from './sections/Process';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import Faq from './sections/Faq';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

import './styles/global.css';
import './styles/components.css';
import './styles/sections.css';

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustedBy />
        <Services />
        <WhyUs />
        <Portfolio />
        <Process />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
