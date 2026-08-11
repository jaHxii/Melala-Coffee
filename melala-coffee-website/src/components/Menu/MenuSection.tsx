import { MenuItem } from '@/types';
import MenuItemCard from './MenuItemCard';

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  showTitle?: boolean;
}

export default function MenuSection({ title, items, showTitle = false }: MenuSectionProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12" role="status" aria-live="polite">
        <div className="max-w-md mx-auto">
          <svg
            className="mx-auto h-12 w-12 text-gray-300 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <p className="text-gray-500 text-lg">No items available in this category at the moment.</p>
          <p className="text-gray-400 text-sm mt-2">Please check back soon or try another category.</p>
        </div>
      </div>
    );
  }

  return (
    <section className="mb-8">
      {showTitle && (
        <h2 className="text-2xl font-bold text-gray-900 mb-6" id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h2>
      )}
      
      {/* Items grid with improved responsive design */}
      <div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        role="list"
        aria-labelledby={showTitle ? `section-${title.toLowerCase().replace(/\s+/g, '-')}` : undefined}
      >
        {items.map((item, index) => (
          <div key={item.id} role="listitem">
            <MenuItemCard item={item} />
          </div>
        ))}
      </div>
      
      {/* Items count for screen readers */}
      <div className="sr-only" aria-live="polite">
        {items.length} item{items.length !== 1 ? 's' : ''} in {title.toLowerCase()}
      </div>
    </section>
  );
}