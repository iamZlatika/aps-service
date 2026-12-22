import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { CUSTOMERS_LINKS } from "@/features/customers/navigation.ts";
import { ORDERS_LINKS } from "@/features/orders/navigation.ts";
import { useReviewLocations } from "@/features/reviews/hooks/useReviewLocations.ts";
import { REVIEW_STATUS_COLORS } from "@/features/reviews/lib/constants.ts";
import type { Review } from "@/features/reviews/types.ts";
import { StatusBadge } from "@/shared/components/common/StatusBadge.tsx";
import { cn } from "@/shared/lib/utils.ts";
import { type ReviewStatus } from "@/shared/types.ts";

const STARS = [1, 2, 3, 4, 5] as const;

export const ReviewStatusBadge = ({ status }: { status: ReviewStatus }) => {
  const { t } = useTranslation();

  return (
    <StatusBadge
      name={t(`reviews.statuses.${status}`)}
      color={REVIEW_STATUS_COLORS[status]}
    />
  );
};

export const AuthorCell = ({ review }: { review: Review }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      {review.customerId === null ? (
        <span className="font-medium">{review.authorName || "—"}</span>
      ) : (
        <Link
          to={CUSTOMERS_LINKS.detail(review.customerId)}
          className="w-fit font-medium text-primary hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {review.authorName || `#${review.customerId}`}
        </Link>
      )}
      <span className="text-xs text-muted-foreground">
        {t(`reviews.badges.${review.authorBadge}`)}
      </span>
    </div>
  );
};

export const OrderCell = ({ review }: { review: Review }) =>
  review.orderId === null ? (
    <span>—</span>
  ) : (
    <Link
      to={ORDERS_LINKS.detail(review.orderId)}
      className="whitespace-nowrap text-primary hover:underline"
      onClick={(e) => e.stopPropagation()}
    >
      {review.orderNumber ?? `#${review.orderId}`}
    </Link>
  );

export const RatingCell = ({ rating }: { rating: number }) => (
  <div
    className="flex items-center gap-0.5"
    role="img"
    aria-label={String(rating)}
  >
    {STARS.map((star) => (
      <Star
        key={star}
        className={`h-4 w-4 ${
          star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ))}
  </div>
);

export const LocationCell = ({ locationId }: { locationId: number | null }) => {
  const { locations } = useReviewLocations();
  const location = locations.find((item) => item.id === locationId);

  return (
    <span>
      {locationId === null ? "—" : (location?.name ?? `#${locationId}`)}
    </span>
  );
};

export const ReplyCell = ({ replyText }: { replyText: string | null }) => {
  const { t } = useTranslation();

  return (
    <span
      className={cn(replyText ? "text-green-600" : "text-muted-foreground")}
    >
      {replyText ? t("reviews.reply.yes") : t("reviews.reply.no")}
    </span>
  );
};
