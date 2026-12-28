import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'top' },
  { label: 'Shop', target: 'catalog' },
  { label: 'New Arrivals', target: 'new-arrivals' },
  { label: 'Collections', target: 'limited-edition' },
  { label: 'About Us', target: 'about' },
];

export function Header({
  bagCount,
  wishlistCount,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenBag,
  onNavigate,
}: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <div className="sticky top-0 z-40">
      {bannerVisible && (
        <div className="bg-jet-black text-pure-white px-4 py-2 flex items-center justify-center relative min-h-[36px]">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-center pr-6 truncate">
            Free Express Shipping Across India Above ₹1,499 · Use Code VYRO10 For 10% Off
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-pure-white/75 hover:text-pure-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-pure-white border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 -ml-2 inline-flex items-center justify-center rounded-sm text-jet-black hover:bg-off-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('top')}
              className="font-display text-[22px] font-semibold tracking-[0.16em] text-jet-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jet-black"
            >
              VYRO
            </button>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="text-xs font-semibold uppercase tracking-[0.1em] text-charcoal-grey hover:text-jet-black relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-jet-black after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jet-black"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-jet-black hover:bg-off-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account and orders"
              className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-jet-black hover:bg-off-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-sm text-jet-black hover:bg-off-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-jet-black text-pure-white text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-sm text-jet-black hover:bg-off-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-jet-black text-pure-white text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-outline-variant bg-pure-white px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="text-left py-2.5 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-jet-black hover:bg-off-white rounded-sm transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        )}
      </header>
    </div>
  );
}
