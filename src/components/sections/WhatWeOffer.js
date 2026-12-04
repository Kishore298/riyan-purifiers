import React from 'react';
import { motion } from 'framer-motion';
import { Droplet, ShieldCheck, Settings, Wrench } from 'lucide-react';

const offers = [
  {
    title: 'RO Purification',
    description: 'Advanced Reverse Osmosis systems calibrated for Chennai Metro and high-TDS borewell water, removing 99% of impurities.',
    icon: <Droplet size={40} className="text-primary" />
  },
  {
    title: 'UV & Copper Filtration',
    description: 'Multi-stage UV sterilization and copper enrichment that eliminates harmful bacteria and viruses for safe drinking water.',
    icon: <ShieldCheck size={40} className="text-primary" />
  },
  {
    title: 'RO AMC Plans in Chennai',
    description: 'Affordable Annual Maintenance Contracts with scheduled filter changes, membrane checks, and full system sanitization.',
    icon: <Settings size={40} className="text-primary" />
  },
  {
    title: 'Same-Day Repair & Service',
    description: 'Expert RO technicians serving all Chennai neighborhoods with quick repair turnaround and genuine spare parts.',
    icon: <Wrench size={40} className="text-primary" />
  }
];

const WhatWeOffer = () => {
  return (
    <section className="py-24 bg-bg relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full blur-3xl"></div>

      <div className="max-w-full md:max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-widest uppercase mb-4">What We Offer</p>
          <h2 className="text-xl md:text-4xl font-extrabold text-text">
            Water Purifier Sales &amp; Service Solutions in Chennai
          </h2>
        </div>

        {/* Layout 2x2 Glass Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-4">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel p-5 hover:shadow-2xl hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="bg-primary/10 md:w-20 w-10 h-10 md:h-20 rounded-2xl flex items-center justify-center mb-3 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                {offer.icon}
              </div>
              <h3 className="text-md md:text-2xl font-bold text-text mb-2 md:mb-4">{offer.title}</h3>
              <p className="text-sm md:text-lg text-gray-600 leading-relaxed">
                {offer.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatWeOffer;