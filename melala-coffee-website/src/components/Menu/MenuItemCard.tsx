import { MenuItem } from '@/types';
import Image from 'next/image';

interface MenuItemCardProps {
  item: MenuItem;
}

const dietaryIcons = {
  'vegan': { symbol: 'V', label: 'Vegan', color: 'bg-green-100 text-green-800' },
  'dairy-free': { symbol: 'DF', label: 'Dairy-Free', color: 'bg-blue-100 text-blue-800' },
  'gluten-free': { symbol: 'GF', label: 'Gluten-Free', color: 'bg-purple-100 text-purple-800' }
};

export default function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <article className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 h-full flex flex-col">
      {/* Optional image */}
      {item.image && (
        <div className="relative aspect-w-16 aspect-h-9 bg-gray-100">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}
      
      <div className="p-4 flex-1 flex flex-col">
        {/* Item name and Amharic name */}
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 leading-tight">
            {item.name}
          </h3>
          {item.nameAmharic && (
            <p className="text-sm text-gray-600 font-ethiopic" lang="am">
              {item.nameAmharic}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 leading-relaxed flex-grow line-clamp-3">
          {item.description}
        </p>

        {/* Dietary restrictions */}
        {item.dietary && item.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.dietary.map((restriction) => {
              const icon = dietaryIcons[restriction];
              return (
                <span
                  key={restriction}
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${icon.color}`}
                  title={icon.label}
                  aria-label={icon.label}
                >
                  {icon.symbol}
                </span>
              );
            })}
          </div>
        )}

        {/* Price and Featured badge */}
        <div className="flex items-center justify-between mt-auto">
          <div className="text-xl font-bold text-primary-brown">
            {item.price.amount} <span className="text-base font-normal">{item.price.currency}</span>
          </div>
          
          {/* Featured badge */}
          {item.featured && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent-gold text-gray-900">
              ⭐ Popular
            </span>
          )}
        </div>
      </div>
    </article>
  );
}