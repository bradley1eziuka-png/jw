import { Star } from "lucide-react";
import { business } from "@/lib/business";

/** Official multicolor Google "G" mark. */
export function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google" focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/** Row of five filled yellow stars. */
export function GoogleStars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-[#FBBC05] text-[#FBBC05]`} aria-hidden />
      ))}
    </span>
  );
}

/** Compact "G ★★★★★ 4.5 on Google · 6 Reviews" pill used in the hero. */
export function GoogleRatingBadge({ className = "" }: { className?: string }) {
  const { rating, count } = business.googleReviews;
  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-border bg-background/95 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur-sm ${className}`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5">
        <GoogleLogo className="h-5 w-5" />
      </span>
      <GoogleStars className="h-4 w-4" />
      <span className="text-sm font-semibold text-foreground">
        {rating.toFixed(1)} on Google
        <span className="mx-1.5 text-muted-foreground">·</span>
        {count} Reviews
      </span>
    </div>
  );
}
