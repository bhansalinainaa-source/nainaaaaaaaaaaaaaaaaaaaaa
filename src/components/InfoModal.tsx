import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { InfoModalTopic, PlacedOrder } from '../types';

interface InfoModalProps {
  topic: InfoModalTopic;
  orders: PlacedOrder[];
  onClose: () => void;
}

const STATIC_CONTENT: Record<
  Exclude<InfoModalTopic, null | 'track'>,
  { title: string; paragraphs: string[] }
> = {
  shipping: {
    title: 'Shipping & 7-Day Returns',
    paragraphs: [
      'Free express air shipping across India on all orders above ₹1,499. Orders under ₹1,499 carry a flat ₹99 delivery fee.',
      'Metro deliveries to Mumbai, New Delhi, Bengaluru, Hyderabad, Chennai, and Pune typically arrive within 2–4 business days. All other PIN codes ship in 4–6 business days.',
      'Unused garments with original tags can be exchanged or returned within 7 days of delivery. Contact care@vyro.in or WhatsApp +91 98200 41290 with your order ID.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'VYRO collects only the shipping and contact information required to fulfill orders and provide customer support.',
      'Your shopping bag, wishlist, and order confirmation history in this storefront are stored locally in your browser session.',
      'We never sell or share customer details with third-party marketing networks.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'All prices listed on VYRO are in Indian Rupees (INR) and inclusive of applicable GST.',
      'Limited edition capsule releases (such as Monolith Capsule 04) are produced in strictly capped batches and archived permanently once sold out.',
      'Promo code VYRO10 grants 10% off eligible orders at checkout and cannot be combined with other promotional offers.',
    ],
  },
};

export function InfoModal({ topic, orders, onClose }: InfoModalProps) {
  const [lookupId, setLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  useEffect(() => {
    if (!topic) return;
    setLookupId('');
    setLookupResult(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().replace(/^#/, '').toUpperCase();
    const found = orders.find((o) => o.orderId.toUpperCase() === cleaned);
    if (found) {
      setLookupResult(
        `Order #${found.orderId} (${found.date}) is ${found.status} — preparing express dispatch to ${found.city}, ${found.state}.`
      );
    } else {
      setLookupResult(
        `No matching local order found for "${cleaned}". Place an order or check your confirmation ID.`
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-jet-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={topic === 'track' ? 'Track Your Order' : STATIC_CONTENT[topic].title}
    >
      <div
        className="bg-pure-white border border-outline-variant rounded-sm w-full max-w-lg shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-[22px] font-medium text-jet-black">
            {topic === 'track' ? 'Track Your Order' : STATIC_CONTENT[topic].title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-off-white text-jet-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {topic === 'track' ? (
            <>
              <p className="text-sm text-charcoal-grey">
                Enter your VYRO order ID (for example <span className="font-mono">VYR-2026-4821</span>) to check dispatch status.
              </p>
              <form onSubmit={handleTrackSubmit} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  placeholder="VYR-2026-XXXX"
                  className="flex-1 min-w-0 bg-pure-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm font-mono uppercase text-jet-black focus:border-jet-black focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-jet-black text-pure-white px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.1em] hover:bg-charcoal-grey transition-colors"
                >
                  Track
                </button>
              </form>
              {lookupResult && (
                <p className="bg-off-white border border-outline-variant rounded-sm p-3.5 text-xs text-charcoal-grey leading-relaxed">
                  {lookupResult}
                </p>
              )}
            </>
          ) : (
            STATIC_CONTENT[topic].paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-charcoal-grey"
              >
                {paragraph}
              </p>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
