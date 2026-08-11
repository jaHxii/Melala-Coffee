'use client';

import Image from 'next/image';
import { GiCoffeeBeans, GiCoffeeCup } from 'react-icons/gi';
import { FaUsers } from 'react-icons/fa';

const FeaturedServices = () => {
  const services = [
    {
      id: 1,
      icon: <GiCoffeeBeans className="w-12 h-12 text-primary-brown" />,
      title: "Traditional Coffee",
      description: "Experience authentic Ethiopian coffee ceremony with traditional Jebena pots and time-honored brewing methods passed down through generations.",
      features: ["Jebena Coffee Ceremony", "Single-Origin Ethiopian Beans", "Traditional Roasting Methods"]
    },
    {
      id: 2,
      icon: <GiCoffeeCup className="w-12 h-12 text-primary-brown" />,
      title: "Specialty Drinks",
      description: "From classic espresso to our signature Ethiopian-inspired beverages, discover unique flavors that celebrate our rich coffee heritage.",
      features: ["Signature Ethiopian Blends", "Artisan Espresso Drinks", "Traditional & Modern Fusion"]
    },
    {
      id: 3,
      icon: <FaUsers className="w-12 h-12 text-primary-brown" />,
      title: "Community Space",
      description: "More than just a café - we're a gathering place where neighbors connect, stories are shared, and Ethiopian coffee culture comes alive.",
      features: ["Comfortable Seating Areas", "Cultural Events", "Community Gatherings"]
    }
  ];

  return (
    <section className="py-16 bg-secondary-cream">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-lg text-primary-brown mb-4">
            Experience Authentic Ethiopian Coffee Culture
          </h2>
          <p className="text-text-light max-w-2xl mx-auto text-lg">
            At Melala Coffee Wesen, we bring you the true taste of Ethiopia through traditional methods, 
            quality ingredients, and warm community spirit.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="card bg-white p-8 text-center hover:shadow-xl transition-all duration-300">
              {/* Icon */}
              <div className="flex justify-center mb-6">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="heading-sm text-primary-brown mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-text-light mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="text-sm text-primary-brown flex items-center justify-center">
                    <span className="w-2 h-2 bg-accent-green rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-text-light mb-6">
            Ready to experience authentic Ethiopian coffee culture?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/menu" 
              className="btn-primary px-8 py-3"
              aria-label="View our full menu"
            >
              Explore Our Menu
            </a>
            <a 
              href="/about" 
              className="btn-secondary px-8 py-3"
              aria-label="Learn more about our story"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;