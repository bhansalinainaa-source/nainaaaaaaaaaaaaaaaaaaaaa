import { Star } from 'lucide-react';
import { REVIEWS } from '../data/catalog';

export function ReviewsSection() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-16 border-b border-outline-variant scroll-mt-24"
    >
      <div className="mb-8 space-y-1.5">
        <h2 className="font-headline text-[30px] sm:text-[32px] leading-tight font-medium tracking-[-0.015em] text-jet-black">
          Verified Community
        </h2>
        <p className="text-sm text-charcoal-grey tabular-nums">
          Rated 4.9/5 across 2,400+ orders delivered in India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {REVIEWS.map((review) => (
          <article
            key={review.id}
            className="h-full bg-off-white border border-outline-variant rounded-sm p-6 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3.5">
              <div
                className="flex items-center gap-1 text-jet-black"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-jet-black text-jet-black"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-charcoal-grey">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <footer className="pt-4 border-t border-outline-variant">
              <h3 className="text-[15px] font-semibold text-jet-black">
                {review.author}
              </h3>
              <p className="text-xs text-secondary-ink mt-0.5">
                {review.city} · {review.productName} ({review.size})
              </p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
