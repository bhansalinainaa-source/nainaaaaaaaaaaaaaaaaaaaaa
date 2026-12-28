import { useCallback, useEffect, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { BagDrawer } from './components/BagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CategoryStrip } from './components/CategoryStrip';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { LimitedEditionSection } from './components/LimitedEditionSection';
import { LookbookNewsletterSection } from './components/LookbookNewsletterSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ReviewsSection } from './components/ReviewsSection';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { INITIAL_BAG, PRODUCTS, PROMO_CODE } from './data/catalog';
import type {
  BagItem,
  CategoryName,
  GarmentSize,
  InfoModalTopic,
  PlacedOrder,
  Product,
  SortMode,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [bag, setBag] = useState<BagItem[]>(() =>
    readStorage<BagItem[]>('vyro_bag', INITIAL_BAG)
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>('vyro_wishlist', [])
  );
  const [orders, setOrders] = useState<PlacedOrder[]>(() =>
    readStorage<PlacedOrder[]>('vyro_orders', [])
  );
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readStorage<string | null>('vyro_newsletter', null)
  );

  const [activeCategory, setActiveCategory] = useState<CategoryName>('All');
  const [capsuleOnly, setCapsuleOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>({});
  const [promoApplied, setPromoApplied] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('vyro_bag', JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem('vyro_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem('vyro_orders', JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem('vyro_newsletter', JSON.stringify(subscribedEmail));
    } catch {
      // Ignore storage quota errors
    }
  }, [subscribedEmail]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const filteredProducts = useMemo(() => {
    let list = capsuleOnly
      ? PRODUCTS.filter((p) => p.isCapsule)
      : activeCategory === 'All'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortMode === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortMode === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, capsuleOnly, sortMode]);

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.qty, 0),
    [bag]
  );

  const handleSelectSize = useCallback((productId: string, size: GarmentSize) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  }, []);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const prod = PRODUCTS.find((p) => p.id === productId);
        if (exists) {
          if (prod) showToast(`Removed ${prod.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (prod) showToast(`Saved ${prod.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const addItemToBag = useCallback(
    (product: Product, colorOverride?: string, openDrawer = true) => {
      const size = selectedSizes[product.id] || 'M';
      const color = colorOverride || product.colors[0];
      setBag((prev) => {
        const existingIndex = prev.findIndex(
          (i) => i.id === product.id && i.size === size && i.color === color
        );
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            size,
            color,
            qty: 1,
            img: product.img,
            imgPositionClass: product.imgPositionClass,
          },
        ];
      });
      showToast(`Added ${product.name} (${size}) to bag`);
      if (openDrawer) setBagOpen(true);
    },
    [selectedSizes, showToast]
  );

  const handleBuyNow = useCallback(
    (product: Product, colorOverride?: string) => {
      addItemToBag(product, colorOverride, false);
      setCheckoutOpen(true);
    },
    [addItemToBag]
  );

  const handleUpdateQty = useCallback((index: number, delta: number) => {
    setBag((prev) => {
      const updated = prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0);
      return updated;
    });
  }, []);

  const handleRemoveBagItem = useCallback((index: number) => {
    setBag((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleApplyPromo = useCallback((code: string) => {
    if (code.toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      return true;
    }
    return false;
  }, []);

  const handlePlaceOrder = useCallback((order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setBag([]);
    setPromoApplied(false);
  }, []);

  const handleSelectCategoryAndScroll = useCallback(
    (category: CategoryName) => {
      setCapsuleOnly(false);
      setActiveCategory(category);
      scrollToSection('catalog');
    },
    [scrollToSection]
  );

  const handleShopCapsule = useCallback(() => {
    setCapsuleOnly(true);
    setActiveCategory('All');
    scrollToSection('catalog');
  }, [scrollToSection]);

  const handleOpenProductById = useCallback((productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) setActiveProduct(found);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-pure-white text-jet-black">
      <Header
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          onShopNow={() => scrollToSection('catalog')}
          onExploreCollection={() => scrollToSection('limited-edition')}
        />

        <CategoryStrip
          activeCategory={capsuleOnly ? 'All' : activeCategory}
          onSelectCategory={handleSelectCategoryAndScroll}
        />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          capsuleOnly={capsuleOnly}
          sortMode={sortMode}
          selectedSizes={selectedSizes}
          wishlist={wishlist}
          onCategoryChange={(cat) => {
            setCapsuleOnly(false);
            setActiveCategory(cat);
          }}
          onClearCapsule={() => setCapsuleOnly(false)}
          onSortChange={setSortMode}
          onSelectSize={handleSelectSize}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={(product) => addItemToBag(product)}
          onBuyNow={(product) => handleBuyNow(product)}
          onOpenDetail={setActiveProduct}
        />

        <LimitedEditionSection onShopCapsule={handleShopCapsule} />

        <ReviewsSection />

        <LookbookNewsletterSection
          onOpenProductById={handleOpenProductById}
          subscribedEmail={subscribedEmail}
          onSubscribe={(email) => {
            setSubscribedEmail(email);
            showToast('Welcome to the VYRO Inner Circle');
          }}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategoryAndScroll}
        onOpenInfo={setInfoTopic}
      />

      <SearchModal
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setActiveProduct}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistedProducts}
        selectedSizes={selectedSizes}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(product) => {
          setWishlistOpen(false);
          addItemToBag(product);
        }}
        onOpenDetail={setActiveProduct}
      />

      <BagDrawer
        open={bagOpen}
        items={bag}
        promoApplied={promoApplied}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveBagItem}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setPromoApplied(false)}
        onProceedCheckout={() => {
          setBagOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <ProductDetailModal
        product={activeProduct}
        selectedSize={activeProduct ? selectedSizes[activeProduct.id] || 'M' : 'M'}
        isWished={activeProduct ? wishlist.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onSelectSize={handleSelectSize}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={(product, color) => addItemToBag(product, color, true)}
        onBuyNow={(product, color) => handleBuyNow(product, color)}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={bag}
        promoApplied={promoApplied}
        onClose={() => setCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />

      <AccountModal
        open={accountOpen}
        orders={orders}
        wishlistCount={wishlist.length}
        onClose={() => setAccountOpen(false)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <InfoModal
        topic={infoTopic}
        orders={orders}
        onClose={() => setInfoTopic(null)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-jet-black text-pure-white px-5 py-2.5 rounded-sm text-xs font-medium tracking-wide shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
