'use client';

import { useState } from 'react';
import { MenuCategory } from '@/types';
import { menuCategories, getMenuItemsByCategory, getAllMenuItems } from '@/data/businessInfo';
import MenuCategoryNav from '@/components/Menu/MenuCategoryNav';
import MenuSection from '@/components/Menu/MenuSection';

export default function MenuPageClient() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('coffee');

  // Prepare categories with item counts
  const categoriesWithCounts = menuCategories.map(category => ({
    ...category,
    count: getMenuItemsByCategory(category.id).length
  }));

  // Get items for the active category
  const activeItems = getMenuItemsByCategory(activeCategory);
  const activeCategoryInfo = menuCategories.find(cat => cat.id === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero section */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="heading-lg mb-4">Our Menu</h1>
            <p className="text-lg text-text-light mb-2">
              Authentic Ethiopian Coffee & Traditional Cuisine
            </p>
            <p className="text-sm text-text-light">
              All prices are in Ethiopian Birr (ETB). Call us at{' '}
              <a href="tel:+251911609157" className="text-primary-brown font-semibold hover:underline">
                091 160 91 57
              </a>{' '}
              to place your order ahead of time.
            </p>
          </div>
        </div>
      </div>

      {/* Menu content */}
      <div className="container mx-auto px-4 py-8" data-section="menu">
        {/* Category Navigation */}
        <MenuCategoryNav
          categories={categoriesWithCounts}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Menu Items */}
        <MenuSection
          title={activeCategoryInfo?.name || ''}
          items={activeItems}
          showTitle={false}
        />

        {/* Order ahead CTA section */}
        <div className="mt-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Order?</h2>
            <p className="text-text-light mb-6 max-w-2xl mx-auto">
              Call us or visit our café in Wesen to enjoy fresh Ethiopian coffee and traditional cuisine.
              Orders typically ready in 10-15 minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              {/* Phone CTA */}
              <a
                href="tel:+251911609157"
                className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-primary-brown hover:bg-primary-brown/90 transition-colors duration-200 min-w-[200px]"
                aria-label="Call Melala Coffee to place an order"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call to Order
              </a>

              {/* Location CTA */}
              <a
                href="/location"
                className="inline-flex items-center px-6 py-3 border-2 border-primary-brown rounded-lg shadow-sm text-base font-medium text-primary-brown bg-white hover:bg-gray-50 transition-colors duration-200 min-w-[200px]"
                aria-label="View location and directions to Melala Coffee"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Visit Us
              </a>
            </div>

            {/* Additional ordering info */}
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="font-semibold text-gray-900 mb-1">📞 Phone Orders</div>
                  <div>Call 091 160 91 57</div>
                  <div className="text-xs">Available during business hours</div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">⏰ Preparation Time</div>
                  <div>10-15 minutes</div>
                  <div className="text-xs">Freshly made to order</div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">💳 Payment</div>
                  <div>Cash, Telebirr, CBE</div>
                  <div className="text-xs">Multiple options available</div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200 text-center">
                <p className="font-semibold text-gray-900 mb-1">📱 Telegram Orders Coming Soon!</p>
                <p className="text-xs">We're working on convenient messaging-based ordering.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}