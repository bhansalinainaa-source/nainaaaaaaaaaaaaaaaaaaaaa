import { FormEvent, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { LOOKBOOK_ITEMS, PROMO_CODE } from '../data/catalog';
import { BrandImage } from './BrandImage';

interface LookbookNewsletterSectionProps {
  onOpenProductById: (productId: string) => void;
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function LookbookNewsletterSection({
  onOpenProductById,
  subscribedEmail,
  onSubscribe,
}: LookbookNewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    onSubscribe(cleaned);
    setEmail('');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-8 space-y-1.5">
        <h2 className="font-headline text-[30px] sm:text-[32px] leading-tight font-medium tracking-[-0.015em] text-jet-black">
          @VYRO.INDIA
        </h2>
        <p className="text-sm text-charcoal-grey">
          Tag #WearYourIdentity to be featured in our monthly lookbook.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {LOOKBOOK_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenProductById(item.productId)}
            className="group relative aspect-square overflow-hidden rounded-sm border border-outline-variant bg-off-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
          >
            <BrandImage
              src={item.img}
              alt={`${item.caption} by ${item.handle}`}
              positionClass={item.imgPositionClass}
              className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jet-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
              <div>
                <p className="text-xs font-semibold text-pure-white">
                  {item.caption}
                </p>
                <p className="text-[11px] text-pure-white/80">{item.handle}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-off-white border border-outline-variant rounded-sm p-6 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-md space-y-2">
          <h3 className="font-headline text-[24px] leading-snug font-medium text-jet-black">
            Join the VYRO Inner Circle
          </h3>
          <p className="text-sm leading-relaxed text-charcoal-grey">
            Early access to limited capsule drops and private Mumbai &amp; Delhi
            pop-ups.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-md"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address for VYRO Inner Circle"
            className="flex-1 min-w-0 bg-pure-white border border-outline-variant rounded-sm px-4 py-3 text-sm text-jet-black placeholder:text-secondary-ink focus:border-jet-black focus:outline-none"
          />
          <button
            type="submit"
            className="bg-jet-black text-pure-white px-6 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal-grey transition-colors shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jet-black"
          >
            Subscribe
          </button>
        </form>
      </div>

      {subscribedEmail && (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-success">
          <span>
            Welcome to VYRO ({subscribedEmail}). Use code{' '}
            <strong className="font-mono font-medium">{PROMO_CODE}</strong> at
            checkout for 10% off.
          </span>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-jet-black border border-outline-variant rounded-sm px-2.5 py-1 hover:border-jet-black transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy Code
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
