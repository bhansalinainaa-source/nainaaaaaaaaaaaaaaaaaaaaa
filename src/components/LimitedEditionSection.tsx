import { ASSETS } from '../data/catalog';
import { BrandImage } from './BrandImage';

interface LimitedEditionSectionProps {
  onShopCapsule: () => void;
}

export function LimitedEditionSection({
  onShopCapsule,
}: LimitedEditionSectionProps) {
  return (
    <section
      id="limited-edition"
      className="bg-off-white border-b border-outline-variant scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 overflow-hidden rounded-sm border border-outline-variant bg-surface-container">
          <BrandImage
            src={ASSETS.monolith}
            alt="VYRO Monolith Capsule 04 Limited Edition"
            positionClass="object-[50%_20%]"
            className="w-full h-[360px] sm:h-[440px]"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="inline-flex w-fit px-3 py-1 rounded-sm bg-warm-beige text-jet-black text-xs font-semibold uppercase tracking-[0.14em]">
            Limited Edition · 150 Units
          </span>
          <h2 className="font-display text-[clamp(2rem,3.5vw,2.5rem)] leading-[1.14] font-semibold tracking-[-0.015em] text-jet-black text-balance">
            Monolith Capsule 04
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal-grey max-w-prose">
            Structured outerwear and heavyweight monochrome layers tailored for crisp
            evenings across Delhi, Mumbai, and Bengaluru. Once sold out, silhouettes
            are archived permanently.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onShopCapsule}
              className="inline-flex items-center justify-center bg-jet-black text-pure-white px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal-grey transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
            >
              Shop Capsule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
