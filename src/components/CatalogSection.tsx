import { Heart, Star } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { CategoryName, GarmentSize, Product, SortMode } from '../types';
import { BrandImage } from './BrandImage';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: CategoryName;
  capsuleOnly: boolean;
  sortMode: SortMode;
  selectedSizes: Record<string, GarmentSize>;
  wishlist: string[];
  onCategoryChange: (category: CategoryName) => void;
  onClearCapsule: () => void;
  onSortChange: (sort: SortMode) => void;
  onSelectSize: (productId: string, size: GarmentSize) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

const FILTER_TABS: CategoryName[] = [
  'All',
  'Hoodies',
  'Sweatshirts',
  'Jackets',
  'Pants',
  'T-Shirts',
  'Shirts',
];

const SIZES: GarmentSize[] = ['S', 'M', 'L', 'XL'];

export function CatalogSection({
  products,
  activeCategory,
  capsuleOnly,
  sortMode,
  selectedSizes,
  wishlist,
  onCategoryChange,
  onClearCapsule,
  onSortChange,
  onSelectSize,
  onToggleWishlist,
  onAddToBag,
  onBuyNow,
  onOpenDetail,
}: CatalogSectionProps) {
  return (
    <section
      id="catalog"
      className="max-w-7xl mx-auto px-6 py-16 border-b border-outline-variant scroll-mt-24"
    >
      <div
        id="new-arrivals"
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 scroll-mt-24"
      >
        <div className="space-y-1.5">
          <h2 className="font-headline text-[30px] sm:text-[32px] leading-tight font-medium tracking-[-0.015em] text-jet-black">
            {capsuleOnly ? 'Monolith Capsule 04' : 'New Arrivals & Best Sellers'}
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-sm text-charcoal-grey">
            <span>
              {capsuleOnly
                ? 'Showing the 4 limited heavyweight archive silhouettes.'
                : 'Select your size and add directly to your bag.'}
            </span>
            {capsuleOnly && (
              <button
                type="button"
                onClick={onClearCapsule}
                className="text-xs font-semibold uppercase tracking-[0.08em] text-jet-black underline underline-offset-4 hover:text-charcoal-grey"
              >
                Show All Pieces
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter products by category"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = !capsuleOnly && activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onCategoryChange(tab)}
                  className={`px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black ${
                    isSelected
                      ? 'bg-jet-black text-pure-white border border-jet-black'
                      : 'bg-pure-white text-jet-black border border-outline-variant hover:border-jet-black'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <select
            value={sortMode}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            aria-label="Sort products"
            className="bg-pure-white border border-outline-variant rounded-sm px-3 py-2 text-xs font-semibold text-jet-black focus:border-jet-black focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-off-white border border-outline-variant rounded-sm p-12 text-center space-y-4">
          <p className="text-base font-medium text-jet-black">
            No garments match the current filter.
          </p>
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className="bg-jet-black text-pure-white px-6 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.1em] hover:bg-charcoal-grey transition-colors"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {products.map((product) => {
            const selectedSize = selectedSizes[product.id] || 'M';
            const isWished = wishlist.includes(product.id);
            const discountPct = Math.round(
              ((product.mrp - product.price) / product.mrp) * 100
            );

            return (
              <article
                key={product.id}
                className="group h-full bg-pure-white border border-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-150 hover:border-jet-black/40"
              >
                <div>
                  <div className="relative aspect-[3/4] bg-off-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onOpenDetail(product)}
                      aria-label={`View details for ${product.name}`}
                      className="block w-full h-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-jet-black"
                    >
                      <BrandImage
                        src={product.img}
                        alt={product.name}
                        positionClass={product.imgPositionClass}
                        className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-pure-white/95 text-jet-black text-[11px] font-semibold uppercase tracking-[0.08em] border border-outline-variant pointer-events-none">
                      {product.tag}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWished
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      aria-pressed={isWished}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-pure-white/95 text-jet-black flex items-center justify-center border border-outline-variant hover:border-jet-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWished ? 'fill-jet-black text-jet-black' : 'text-jet-black'
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>

                  <div className="p-4 flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(product)}
                        className="text-left text-[15px] font-semibold text-jet-black hover:underline underline-offset-4 leading-snug"
                      >
                        {product.name}
                      </button>
                      <span className="inline-flex items-center gap-1 text-xs text-secondary-ink shrink-0 tabular-nums pt-0.5">
                        {product.rating.toFixed(1)}
                        <Star className="w-3 h-3 fill-jet-black text-jet-black" />
                      </span>
                    </div>

                    <p className="text-xs text-secondary-ink">
                      {product.category} · {product.colors.join(', ')}
                    </p>

                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-[15px] font-semibold text-jet-black">
                        {formatINR(product.price)}
                      </span>
                      <span className="text-xs text-secondary-ink line-through">
                        {formatINR(product.mrp)}
                      </span>
                      {discountPct > 0 && (
                        <span className="text-xs font-medium text-success">
                          {discountPct}% off
                        </span>
                      )}
                    </div>

                    <div
                      className="flex items-center gap-1.5 pt-1"
                      role="group"
                      aria-label={`Select size for ${product.name}`}
                    >
                      {SIZES.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => onSelectSize(product.id, size)}
                            className={`w-9 h-8 rounded-sm text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-jet-black ${
                              active
                                ? 'bg-jet-black text-pure-white border border-jet-black'
                                : 'bg-pure-white text-jet-black border border-outline-variant hover:border-jet-black'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onAddToBag(product)}
                    className="bg-jet-black text-pure-white py-2.5 px-3 rounded-sm text-xs font-semibold uppercase tracking-[0.08em] hover:bg-charcoal-grey transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(product)}
                    className="border border-jet-black text-jet-black py-2.5 px-3 rounded-sm text-xs font-semibold uppercase tracking-[0.08em] hover:bg-off-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
                  >
                    Buy Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
