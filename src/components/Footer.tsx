import type { CategoryName, InfoModalTopic } from '../types';

interface FooterProps {
  onSelectCategory: (category: CategoryName) => void;
  onOpenInfo: (topic: Exclude<InfoModalTopic, null>) => void;
}

export function Footer({ onSelectCategory, onOpenInfo }: FooterProps) {
  return (
    <footer className="bg-jet-black text-pure-white border-t border-charcoal-grey">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <span className="block font-display text-[22px] font-semibold tracking-[0.16em]">
            VYRO
          </span>
          <p className="text-xs leading-relaxed text-pure-white/75 max-w-xs">
            Wear Your Identity. Minimalist luxury streetwear crafted in India for
            the modern wardrobe.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-pure-white mb-1">
            Shop
          </h4>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            New Arrivals
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Hoodies')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Hoodies &amp; Sweatshirts
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Jackets')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Jackets &amp; Overshirts
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Pants')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Wide-Leg Trousers
          </button>
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-pure-white mb-1">
            Customer Care
          </h4>
          <button
            type="button"
            onClick={() => onOpenInfo('shipping')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Shipping &amp; 7-Day Returns
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('track')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Track Your Order
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('privacy')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('terms')}
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            Terms &amp; Conditions
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-pure-white mb-1">
            Support
          </h4>
          <a
            href="mailto:care@vyro.in"
            className="text-xs text-pure-white/75 hover:text-pure-white transition-colors"
          >
            care@vyro.in
          </a>
          <p className="text-xs text-pure-white/75 tabular-nums">
            WhatsApp: +91 98200 41290
          </p>
          <p className="text-xs text-pure-white/55">Mon–Sat, 10 AM – 7 PM IST</p>
        </div>
      </div>

      <div className="border-t border-pure-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-pure-white/55">
          <p>© {new Date().getFullYear()} VYRO Apparel India. All rights reserved.</p>
          <p>Mumbai · New Delhi · Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
