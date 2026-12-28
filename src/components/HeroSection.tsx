import { ASSETS } from '../data/catalog';
import { BrandImage } from './BrandImage';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreCollection: () => void;
}

export function HeroSection({ onShopNow, onExploreCollection }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-jet-black text-pure-white overflow-hidden"
    >
      <div className="relative min-h-[540px] md:min-h-[600px] lg:min-h-[640px] flex items-end">
        <BrandImage
          src={ASSETS.hero}
          alt="VYRO Autumn Winter Streetwear Collection"
          positionClass="object-[50%_28%]"
          className="absolute inset-0 w-full h-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-jet-black/85 via-jet-black/45 to-jet-black/20"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-14 md:py-20 flex flex-col gap-6">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="inline-flex w-fit px-3 py-1 rounded-sm bg-warm-beige text-jet-black text-xs font-semibold uppercase tracking-[0.14em]">
              Autumn / Winter · India Edit
            </span>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] font-semibold text-pure-white text-balance">
              DEFINE YOUR EVERYDAY.
            </h1>
            <p className="text-base leading-relaxed text-pure-white/90 max-w-lg">
              Premium essentials. Effortless style. Made for every day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onShopNow}
              className="inline-flex items-center justify-center bg-pure-white text-jet-black px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-off-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
            >
              Shop Now
            </button>
            <button
              type="button"
              onClick={onExploreCollection}
              className="inline-flex items-center justify-center border border-pure-white/90 text-pure-white px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-pure-white hover:text-jet-black transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
