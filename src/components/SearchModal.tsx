import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { Product } from '../types';
import { BrandImage } from './BrandImage';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.category.toLowerCase().includes(normalized) ||
          p.fabric.toLowerCase().includes(normalized) ||
          p.colors.some((c) => c.toLowerCase().includes(normalized))
      )
    : products;

  return (
    <div
      className="fixed inset-0 z-50 bg-jet-black/60 flex items-start justify-center pt-16 sm:pt-24 px-4 sm:px-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div
        className="bg-pure-white border border-outline-variant rounded-sm w-full max-w-2xl p-5 sm:p-6 flex flex-col gap-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-outline-variant pb-3.5">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Search className="w-5 h-5 text-secondary-ink shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hoodies, wide trousers, boxy tees..."
              className="w-full border-0 p-0 text-base text-jet-black placeholder:text-secondary-ink focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between text-xs text-secondary-ink">
          <span>
            {normalized
              ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for "${query.trim()}"`
              : 'Popular silhouettes'}
          </span>
        </div>

        {matches.length === 0 ? (
          <p className="py-8 text-center text-sm text-secondary-ink">
            No garments found. Try searching &ldquo;hoodie&rdquo;, &ldquo;bomber&rdquo;, or &ldquo;trousers&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[55vh] overflow-y-auto pr-1">
            {matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(product);
                }}
                className="flex items-center gap-3.5 p-2.5 border border-outline-variant rounded-sm text-left hover:border-jet-black transition-colors"
              >
                <div className="w-14 h-[72px] shrink-0 overflow-hidden rounded-sm bg-off-white">
                  <BrandImage
                    src={product.img}
                    alt={product.name}
                    positionClass={product.imgPositionClass}
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-jet-black truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-secondary-ink mt-0.5">
                    {product.category} · {product.colors[0]}
                  </p>
                  <p className="text-sm font-semibold text-jet-black tabular-nums mt-1">
                    {formatINR(product.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
