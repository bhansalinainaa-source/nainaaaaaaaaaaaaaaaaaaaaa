import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { GarmentSize, Product } from '../types';
import { BrandImage } from './BrandImage';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  selectedSizes: Record<string, GarmentSize>;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  selectedSizes,
  onClose,
  onRemove,
  onMoveToBag,
  onOpenDetail,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-jet-black/60 flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <aside
        className="bg-pure-white w-full max-w-md h-full flex flex-col border-l border-outline-variant shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-outline-variant flex items-center justify-between">
          <div>
            <h3 className="font-headline text-[22px] font-medium text-jet-black">
              Saved Wishlist
            </h3>
            <p className="text-xs text-secondary-ink tabular-nums mt-0.5">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {products.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-sm font-medium text-jet-black">
                Your wishlist is empty.
              </p>
              <p className="text-xs text-secondary-ink">
                Tap the heart icon on any piece to save it here.
              </p>
            </div>
          ) : (
            products.map((product) => {
              const size = selectedSizes[product.id] || 'M';
              return (
                <div
                  key={product.id}
                  className="flex gap-4 border-b border-outline-variant pb-4"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetail(product);
                    }}
                    className="w-20 h-24 shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-off-white"
                  >
                    <BrandImage
                      src={product.img}
                      alt={product.name}
                      positionClass={product.imgPositionClass}
                      className="w-full h-full"
                    />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenDetail(product);
                          }}
                          className="text-left text-sm font-semibold text-jet-black hover:underline underline-offset-2 truncate block max-w-full"
                        >
                          {product.name}
                        </button>
                        <p className="text-xs text-secondary-ink mt-0.5 tabular-nums">
                          {formatINR(product.price)} · Size {size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-secondary-ink hover:text-error transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onMoveToBag(product)}
                      className="self-start bg-jet-black text-pure-white px-4 py-1.5 rounded-sm text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-charcoal-grey transition-colors"
                    >
                      Move to Bag
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
