import { FormEvent, useEffect, useState } from 'react';
import { Minus, Plus, Tag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  STANDARD_SHIPPING_FEE,
  formatINR,
} from '../data/catalog';
import type { BagItem } from '../types';
import { BrandImage } from './BrandImage';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  promoApplied: boolean;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
  onProceedCheckout: () => void;
}

export function BagDrawer({
  open,
  items,
  promoApplied,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  onProceedCheckout,
}: BagDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const discountedSubtotal = subtotal - discount;
  const qualifiesFreeShipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shipping = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const progressPct = Math.min(100, (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput.trim());
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError(`Invalid code. Try ${PROMO_CODE} for 10% off.`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-jet-black/60 flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside
        className="bg-pure-white w-full max-w-md h-full flex flex-col border-l border-outline-variant shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-outline-variant flex items-center justify-between">
          <div>
            <h3 className="font-headline text-[22px] font-medium text-jet-black">
              Your Bag
            </h3>
            <p className="text-xs text-secondary-ink tabular-nums mt-0.5">
              {items.reduce((sum, i) => sum + i.qty, 0)} items
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="px-6 py-3 bg-off-white border-b border-outline-variant space-y-2">
            <p className="text-xs text-charcoal-grey tabular-nums">
              {qualifiesFreeShipping
                ? 'You unlocked Free Express Shipping across India.'
                : `Add ${formatINR(remainingForFree)} more for Free Express Shipping.`}
            </p>
            <div className="h-1 w-full bg-outline-variant overflow-hidden">
              <div
                className="h-full bg-jet-black transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-sm font-medium text-jet-black">
                Your bag is currently empty.
              </p>
              <p className="text-xs text-secondary-ink">
                Explore our heavyweight essentials to build your rotation.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}-${item.color}`}
                className="flex gap-4 border-b border-outline-variant pb-4"
              >
                <div className="w-20 h-24 shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-off-white">
                  <BrandImage
                    src={item.img}
                    alt={item.name}
                    positionClass={item.imgPositionClass}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-jet-black leading-snug truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-secondary-ink mt-0.5">
                        Size: {item.size} · {item.color}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label={`Remove ${item.name}`}
                      className="p-1 text-secondary-ink hover:text-error transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-outline-variant rounded-sm">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-7 inline-flex items-center justify-center hover:bg-off-white text-jet-black"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold tabular-nums text-jet-black">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-7 inline-flex items-center justify-center hover:bg-off-white text-jet-black"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-jet-black tabular-nums">
                      {formatINR(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-outline-variant bg-off-white flex flex-col gap-4">
            {promoApplied ? (
              <div className="flex items-center justify-between text-xs bg-pure-white border border-outline-variant rounded-sm px-3 py-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-success">
                  <Tag className="w-3.5 h-3.5" />
                  Code <strong className="font-mono">{PROMO_CODE}</strong> applied (10% off)
                </span>
                <button
                  type="button"
                  onClick={onRemovePromo}
                  className="text-secondary-ink hover:text-jet-black underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder={`Promo code (try ${PROMO_CODE})`}
                    aria-label="Promo code"
                    className="flex-1 min-w-0 bg-pure-white border border-outline-variant rounded-sm px-3 py-2 text-xs text-jet-black placeholder:text-secondary-ink focus:border-jet-black focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-jet-black text-jet-black bg-pure-white rounded-sm text-xs font-semibold uppercase tracking-[0.08em] hover:bg-jet-black hover:text-pure-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-error">{promoError}</p>
                )}
              </form>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-charcoal-grey">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-success">
                  <span>Discount ({PROMO_CODE})</span>
                  <span className="tabular-nums">−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-charcoal-grey">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant font-semibold text-base text-jet-black">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full bg-jet-black text-pure-white py-3.5 px-6 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal-grey transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
