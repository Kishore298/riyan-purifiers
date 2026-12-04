import React, { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';

const chennaiAreas = [
  {
    zone: 'West & Central Chennai',
    areas: [
      'Virugambakkam',
      'Vadapalani',
      'Valasaravakkam',
      'Saligramam',
      'KK Nagar',
      'Ashok Nagar',
      'Koyambedu',
      'Porur',
      'T. Nagar',
      'Kodambakkam'
    ]
  },
  {
    zone: 'North & Northwest Chennai',
    areas: [
      'Anna Nagar',
      'Mogappair',
      'Ambattur',
      'Avadi',
      'Poonamallee',
      'Kilpauk',
      'Villivakkam',
      'Perambur',
      'Kolathur',
      'Maduravoyal'
    ]
  },
  {
    zone: 'South Chennai, OMR & ECR',
    areas: [
      'Guindy',
      'Velachery',
      'Adyar',
      'Mylapore',
      'Thiruvanmiyur',
      'Madipakkam',
      'Sholinganallur (OMR)',
      'Tambaram',
      'Chromepet',
      'Pallavaram'
    ]
  }
];

const faqs = [
  {
    question: 'Which areas in Chennai does Riyan Purifiers serve?',
    answer:
      'Based in Virugambakkam (Chennai - 600092), we provide doorstep RO water purifier sales, installation, repair, and AMC service across all of Chennai — including Vadapalani, Valasaravakkam, Anna Nagar, Porur, T. Nagar, Velachery, Adyar, Tambaram, Ambattur, OMR, and ECR.'
  },
  {
    question: 'Do you handle high-TDS borewell water purification in Chennai?',
    answer:
      'Yes. Chennai groundwater often has high TDS, hardness, and iron content. We supply and calibrate multi-stage RO + UV + TDS controllers, whole-house water softeners, and iron removers suited for both Chennai Metro water and borewell water.'
  },
  {
    question: 'Do you offer RO repair and Annual Maintenance Contracts (AMC) for all brands?',
    answer:
      'Yes. Our experienced technicians service all major domestic and commercial RO purifier brands with genuine spare parts, membrane and sediment filter changes, sanitization, and affordable AMC plans across Chennai.'
  },
  {
    question: 'Where is Riyan Purifiers located in Chennai?',
    answer:
      'Our office and service center is at 11/61, 2nd Street, Kumaran Nagar, Virugambakkam, Chennai - 92. We operate Monday to Sunday from 9:00 AM to 8:00 PM.'
  }
];

const ServiceAreasFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="chennai-service-areas" className="py-20 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-primary font-bold tracking-widest uppercase mb-3">
            Service Coverage Across Chennai
          </p>
          <h2 className="text-2xl md:text-4xl font-extrabold text-text mb-4">
            Doorstep RO Water Purifier Service in Chennai
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base md:text-lg">
            From our Virugambakkam center, our technicians provide fast installation, filter replacement, repair, and AMC support for homes, apartments, offices, and industries across Chennai.
          </p>
        </div>

        {/* Chennai Service Zones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {chennaiAreas.map((group) => (
            <div key={group.zone} className="glass-panel p-6 !bg-white/80">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="text-primary flex-shrink-0" size={20} />
                <h3 className="text-lg font-bold text-text">{group.zone}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.areas.map((area) => (
                  <span
                    key={area}
                    className="text-xs sm:text-sm bg-primary/10 text-text px-3 py-1.5 rounded-full font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Chennai FAQs */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl md:text-3xl font-extrabold text-text text-center mb-8">
            Frequently Asked Questions — RO Purifiers in Chennai
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="glass-panel !bg-white/85 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-text hover:text-primary transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`flex-shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreasFAQ;
