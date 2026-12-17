import { business } from "@/lib/business";
import { GoogleLogo, GoogleStars } from "@/components/google-reviews";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

/** Overall rating summary: G logo, rating, stars and review count. */
export function ReviewsSummary() {
  const { rating, count } = business.googleReviews;
  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-border bg-white px-5 py-3 shadow-sm">
      <GoogleLogo className="h-7 w-7" />
      <span className="text-3xl font-bold leading-none text-foreground">{rating.toFixed(1)}</span>
      <GoogleStars className="h-5 w-5" />
      <span className="text-sm text-muted-foreground">Based on {count} Google reviews</span>
    </div>
  );
}

/** Traditional white Google-style review cards. */
export function ReviewCards() {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {business.googleReviews.items.map((r, i) => (
        <li key={r.name} className="flex">
          <Reveal delay={(i % 4) * 80} className="flex w-full">
            <figure className="flex w-full flex-col rounded-2xl border border-border bg-white p-6 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.18)]">
              <div className="flex items-start justify-between gap-3">
                <figcaption className="text-base font-semibold text-foreground">
                  {r.name}
                </figcaption>
                <GoogleLogo className="h-6 w-6 shrink-0" />
              </div>
              <div className="mt-2">
                <GoogleStars className="h-[18px] w-[18px]" />
              </div>
              <blockquote className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-foreground/80">
                &ldquo;{r.text}&rdquo;
              </blockquote>
            </figure>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function ReviewsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Customer Reviews" title="What Customers Say About J W Cleaning" />
        <Reveal className="mt-6 flex justify-center">
          <ReviewsSummary />
        </Reveal>
        <div className="mt-10">
          <ReviewCards />
        </div>
        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">
            Since 1992, Willy Robere has built J W Cleaning around one simple belief: quality work
            matters.
          </p>
          <p className="mt-2 font-serif text-base italic text-muted-foreground">
            When Quality Counts
          </p>
        </Reveal>
      </div>
    </section>
  );
}
