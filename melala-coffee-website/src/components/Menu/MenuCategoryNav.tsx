'use client';

import { useState } from 'react';
import { MenuCategory } from '@/types';

interface MenuCategoryNavProps {
  categories: Array<{
    id: MenuCategory;
    name: string;
    description: string;
    count: number;
  }>;
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
}

export default function MenuCategoryNav({ categories, activeCategory, onCategoryChange }: MenuCategoryNavProps) {
  return (
    <div className="mb-8">
      {/* Mobile: Horizontal scrolling tabs */}
      <div className="block md:hidden">
        <div className="flex overflow-x-auto space-x-2 pb-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex-none px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-primary-brown text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category.name}
              <span className="ml-1 text-xs opacity-75">({category.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop: Full tab interface */}
      <div className="hidden md:block">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Menu categories">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'border-primary-brown text-primary-brown'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                aria-current={activeCategory === category.id ? 'page' : undefined}
              >
                <div className="flex flex-col items-center">
                  <span>{category.name}</span>
                  <span className="text-xs mt-1 opacity-75">
                    {category.count} item{category.count !== 1 ? 's' : ''}
                  </span>
                </div>
              </button>
            ))}
          </nav>
        </div>
        
        {/* Category description */}
        <div className="mt-4 mb-6">
          {categories.map((category) => 
            activeCategory === category.id ? (
              <div key={category.id} className="text-text-light text-sm">
                {category.description}
              </div>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
}