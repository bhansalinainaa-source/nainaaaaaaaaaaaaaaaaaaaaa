import { CATEGORIES, formatINR } from '../data/catalog';
import type { CategoryName } from '../types';
import { BrandImage } from './BrandImage';

interface CategoryStripProps {
  activeCategory: CategoryName;
  onSelectCategory: (category: Exclude<CategoryName, 'All'>) => void;
}

export function CategoryStrip({
  activeCategory,
  onSelectCategory,
}: CategoryStripProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 border-b border-outline-variant">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-1.5">
          <h2 className="font-headline text-[30px] sm:text-[32px] leading-tight font-medium tracking-[-0.015em] text-jet-black">
            Shop By Category
          </h2>
          <p className="text-sm text-charcoal-grey">
            Engineered silhouettes in heavyweight Indian cotton and structured weaves.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.name;
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className={`group text-left bg-off-white border rounded-sm overflow-hidden transition-colors duration-150 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black ${
                isActive
                  ? 'border-jet-black'
                  : 'border-outline-variant hover:border-jet-black'
              }`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container">
                <BrandImage
                  src={category.img}
                  alt={category.name}
                  positionClass={category.imgPositionClass}
                  className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-3.5 flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold text-jet-black leading-snug">
                  {category.name}
                </span>
                <span className="text-xs text-secondary-ink tabular-nums">
                  From {formatINR(category.startingPrice)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
