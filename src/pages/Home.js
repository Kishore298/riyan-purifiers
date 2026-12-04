import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/sections/Hero';
import AboutUs from '../components/sections/AboutUs';
import WhatWeOffer from '../components/sections/WhatWeOffer';
import Achievements from '../components/sections/Achievements';
import ProductGallery from '../components/sections/ProductGallery';
import ServiceAreasFAQ from '../components/sections/ServiceAreasFAQ';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="Riyan Purifiers Chennai | RO Water Purifier Sales, Service, Repair & AMC"
        description="Riyan Purifiers in Virugambakkam, Chennai offers domestic & industrial RO water purifier sales, installation, repair, AMC, water softeners, iron removers, and water dispensers across all Chennai areas."
        keywords="Riyan Purifiers Chennai, RO Water Purifier Chennai, RO Service Chennai, RO Repair Virugambakkam, Water Purifier Sales Chennai, Domestic RO System Chennai, Industrial RO Plant Chennai, Water Softener Chennai, Iron Remover Chennai, RO AMC Chennai"
        path="/"
      />
      <Hero />
      <AboutUs />
      <WhatWeOffer />
      <Achievements />
      <ProductGallery />
      <ServiceAreasFAQ />
      <ContactSection />
    </div>
  );
};

export default Home;
