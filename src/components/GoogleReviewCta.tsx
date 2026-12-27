import { FaGoogle } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { REVIEW_PATH, reviewsEnabled } from "@/config/reviews";
import { umamiEvents } from "@/config/umami";

type ButtonProps = React.ComponentProps<typeof Button>;

interface GoogleReviewCtaProps {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  children?: React.ReactNode;
}

export function GoogleReviewCta({
  variant = "forest-outline",
  size,
  className,
  children = "Leave us a Google review",
}: GoogleReviewCtaProps) {
  if (!reviewsEnabled) return null;

  return (
    <Button variant={variant} size={size} className={className} asChild>
      {/* Plain anchor so Next.js does not prefetch the external redirect. */}
      <a
        href={REVIEW_PATH}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event={umamiEvents.REVIEW_CLICK}
      >
        <FaGoogle aria-hidden="true" />
        {children}
      </a>
    </Button>
  );
}
