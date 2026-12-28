import { useEffect } from 'react';
import { Package, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { PlacedOrder } from '../types';

interface AccountModalProps {
  open: boolean;
  orders: PlacedOrder[];
  wishlistCount: number;
  onClose: () => void;
  onOpenWishlist: () => void;
}

export function AccountModal({
  open,
  orders,
  wishlistCount,
  onClose,
  onOpenWishlist,
}: AccountModalProps) {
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
      className="fixed inset-0 z-50 bg-jet-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Account and Orders"
    >
      <div
        className="bg-pure-white border border-outline-variant rounded-sm w-full max-w-lg shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-[22px] font-medium text-jet-black">
            Orders &amp; Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between bg-off-white border border-outline-variant rounded-sm p-4">
            <div>
              <p className="text-sm font-semibold text-jet-black">Guest Wardrobe</p>
              <p className="text-xs text-secondary-ink mt-0.5 tabular-nums">
                {orders.length} {orders.length === 1 ? 'order' : 'orders'} ·{' '}
                {wishlistCount} saved pieces
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenWishlist();
              }}
              className="text-xs font-semibold uppercase tracking-[0.08em] text-jet-black underline underline-offset-4 hover:text-charcoal-grey"
            >
              View Wishlist
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-jet-black">
              Recent Orders
            </h3>
            {orders.length === 0 ? (
              <div className="border border-outline-variant rounded-sm p-8 text-center space-y-2">
                <Package className="w-6 h-6 text-secondary-ink mx-auto" strokeWidth={1.5} />
                <p className="text-sm font-medium text-jet-black">
                  No orders placed yet.
                </p>
                <p className="text-xs text-secondary-ink">
                  Completed checkouts appear here with live dispatch status.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.orderId}
                  className="border border-outline-variant rounded-sm p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-medium text-jet-black">
                      #{order.orderId}
                    </span>
                    <span className="text-xs font-semibold text-success">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-secondary-ink">
                    {order.date} · {order.city}, {order.state} · {order.paymentMethod}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline-variant text-sm">
                    <span className="text-charcoal-grey tabular-nums">
                      {order.items.reduce((sum, i) => sum + i.qty, 0)} items
                    </span>
                    <span className="font-semibold text-jet-black tabular-nums">
                      {formatINR(order.total)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
