import { useEffect, useState } from 'react';
import { Heart, Star, Truck, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/catalog';
import type { GarmentSize, Product } from '../types';
import { BrandImage } from './BrandImage';

interface ProductDetailModalProps {
  product: Product | null;
  selectedSize: GarmentSize;
  isWished: boolean;
  onClose: () => void;
  onSelectSize: (productId: string, size: GarmentSize) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, color: string) => void;
  onBuyNow: (product: Product, color: string) => void;
}

const SIZES: GarmentSize[] = ['S', 'M', 'L', 'XL'];

export function ProductDetailModal({
  product,
  selectedSize,
  isWished,
  onClose,
  onSelectSize,
  onToggleWishlist,
  onAddToBag,
  onBuyNow,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (!product) return;
    setSelectedColor(product.colors[0] || '');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-jet-black/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="bg-pure-white border border-outline-variant rounded-sm w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl my-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-6 bg-off-white relative min-h-[280px] md:min-h-[520px]">
          <BrandImage
            src={product.img}
            alt={product.name}
            positionClass={product.imgPositionClass}
            className="w-full h-full md:absolute md:inset-0"
          />
          <span className="absolute top-4 left-4 px-2.5 py-1 rounded-sm bg-pure-white/95 text-jet-black text-[11px] font-semibold uppercase tracking-[0.1em] border border-outline-variant">
            {product.tag}
          </span>
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-secondary-ink">
                  {product.category}
                </p>
                <h2 className="font-headline text-[26px] leading-tight font-medium text-jet-black mt-1">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-9 h-9 -mr-2 -mt-1 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="text-xl font-semibold text-jet-black">
                {formatINR(product.price)}
              </span>
              <span className="text-sm text-secondary-ink line-through">
                {formatINR(product.mrp)}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-charcoal-grey ml-auto">
                <Star className="w-3.5 h-3.5 fill-jet-black text-jet-black" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="text-sm leading-relaxed text-charcoal-grey">
              {product.description}
            </p>

            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-jet-black">
                Color: <span className="font-normal text-charcoal-grey">{activeColor}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-3.5 py-1.5 rounded-sm text-xs font-medium border transition-colors ${
                      activeColor === color
                        ? 'bg-jet-black text-pure-white border-jet-black'
                        : 'bg-pure-white text-jet-black border-outline-variant hover:border-jet-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-jet-black">
                Size
              </span>
              <div className="flex items-center gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSelectSize(product.id, size)}
                    className={`w-11 h-10 rounded-sm text-xs font-semibold border transition-colors ${
                      selectedSize === size
                        ? 'bg-jet-black text-pure-white border-jet-black'
                        : 'bg-pure-white text-jet-black border-outline-variant hover:border-jet-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-outline-variant pt-4 space-y-2 text-xs text-charcoal-grey">
              <p>
                <span className="font-semibold text-jet-black">Fabric:</span>{' '}
                {product.fabric}
              </p>
              <p>
                <span className="font-semibold text-jet-black">Fit:</span>{' '}
                {product.fit}
              </p>
              <p>
                <span className="font-semibold text-jet-black">Origin:</span>{' '}
                {product.origin}
              </p>
              <p className="inline-flex items-center gap-1.5 text-success pt-1">
                <Truck className="w-3.5 h-3.5" />
                Free express delivery across India above {formatINR(FREE_SHIPPING_THRESHOLD)}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, activeColor);
                  onClose();
                }}
                className="flex-1 bg-jet-black text-pure-white py-3.5 px-5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] hover:bg-charcoal-grey transition-colors"
              >
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWished ? 'Remove from wishlist' : 'Save to wishlist'}
                className="w-12 h-12 inline-flex items-center justify-center border border-outline-variant rounded-sm hover:border-jet-black transition-colors shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWished ? 'fill-jet-black text-jet-black' : 'text-jet-black'
                  }`}
                />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onBuyNow(product, activeColor);
                onClose();
              }}
              className="w-full border border-jet-black text-jet-black py-3 px-5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] hover:bg-off-white transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
