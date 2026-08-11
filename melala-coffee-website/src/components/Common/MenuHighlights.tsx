'use client';

import Link from 'next/link';
import Image from 'next/image';

const MenuHighlights = () => {
  // Sample customer favorite menu items
  const highlights = [
    {
      id: 1,
      name: "Traditional Jebena Coffee",
      description: "Authentic Ethiopian coffee ceremony experience with traditional clay pot brewing",
      price: 45,
      image: "/menu/jebena-coffee.jpg", // Placeholder image
      category: "Traditional"
    },
    {
      id: 2,
      name: "Ethiopian Macchiato",
      description: "Rich espresso with steamed milk, featuring our signature single-origin Ethiopian beans",
      price: 35,
      image: "/menu/ethiopian-macchiato.jpg", // Placeholder image
      category: "Espresso"
    },
    {
      id: 3,
      name: "Honey Wine Coffee",
      description: "Unique fusion inspired by traditional Tej, combining coffee with honey notes",
      price: 50,
      image: "/menu/honey-wine-coffee.jpg", // Placeholder image
      category: "Specialty"
    },
    {
      id: 4,
      name: "Berbere Spiced Latte",
      description: "Our signature latte infused with traditional Ethiopian berbere spice blend",
      price: 40,
      image: "/menu/berbere-latte.jpg", // Placeholder image
      category: "Specialty"
    },
    {
      id: 5,
      name: "Injera Breakfast Combo",
      description: "Traditional Ethiopian sourdough flatbread served with coffee and honey",
      price: 65,
      image: "/menu/injera-combo.jpg", // Placeholder image
      category: "Food"
    },
    {
      id: 6,
      name: "Ethiopian Coffee Beans (250g)",
      description: "Premium single-origin beans from the birthplace of coffee, freshly roasted",
      price: 120,
      image: "/menu/coffee-beans.jpg", // Placeholder image
      category: "Retail"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-lg text-primary-brown mb-4">
            Customer Favorites
          </h2>
          <p className="text-text-light max-w-2xl mx-auto text-lg">
            Discover our most loved items - from traditional Ethiopian coffee ceremonies to modern specialty drinks, 
            each crafted with authentic flavors and premium ingredients.
          </p>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {highlights.map((item) => (
            <div key={item.id} className="card overflow-hidden hover:shadow-xl transition-all duration-300 group">
              {/* Item Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-brown to-amber-800 overflow-hidden">
                {/* Placeholder background with category icon - fallback for missing images */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-brown via-amber-800 to-amber-900" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2 mx-auto">
                      <span className="text-2xl">☕</span>
                    </div>
                    <p className="text-sm opacity-80">{item.category}</p>
                  </div>
                </div>
                {/* Note: Menu item images will be added when actual photos are available
                <Image
                  src={item.image}
                  alt={`${item.name} - ${item.description}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  quality={80}
                />
                */}
              </div>

              {/* Item Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-lg text-primary-brown line-clamp-2">
                    {item.name}
                  </h3>
                  <span className="text-accent-green font-bold text-lg ml-4 flex-shrink-0">
                    {item.price} ETB
                  </span>
                </div>

                <p className="text-text-light text-sm mb-4 line-clamp-3">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs bg-secondary-cream text-primary-brown px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <button 
                    className="text-accent-green hover:text-primary-brown transition-colors text-sm font-medium"
                    aria-label={`Learn more about ${item.name}`}
                  >
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center">
          <div className="mb-6">
            <p className="text-text-light text-lg mb-2">
              Craving more? Explore our complete menu
            </p>
            <p className="text-text-light text-sm">
              Traditional coffee ceremonies, specialty drinks, Ethiopian snacks, and fresh beans
            </p>
          </div>
          
          <Link 
            href="/menu" 
            className="btn-primary px-8 py-4 text-lg inline-flex items-center group"
            aria-label="View our complete menu"
          >
            View Full Menu
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;