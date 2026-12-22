import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useReviewLocations } from "@/features/reviews/hooks/useReviewLocations.ts";
import type { Review } from "@/features/reviews/types.ts";
import { Badge } from "@/shared/components/ui/badge.tsx";
import { REVIEW_STATUSES, type ReviewStatus } from "@/shared/types.ts";

const STARS = [1, 2, 3, 4, 5] as const;

const STATUS_VARIANTS = {
  [REVIEW_STATUSES.PENDING]: "secondary",
  [REVIEW_STATUSES.PUBLISHED]: "default",
  [REVIEW_STATUSES.HIDDEN]: "destructive",
} as const;

export const StatusBadge = ({ status }: { status: ReviewStatus }) => {
  const { t } = useTranslation();

  return (
    <Badge variant={STATUS_VARIANTS[status]}>
      {t(`reviews.statuses.${status}`)}
    </Badge>
  );
};

export const AuthorCell = ({ review }: { review: Review }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      <span>{review.authorName || "—"}</span>
      <span className="text-xs text-muted-foreground">
        {t(`reviews.badges.${review.authorBadge}`)}
      </span>
    </div>
  );
};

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
    <span>{replyText ? t("reviews.reply.yes") : t("reviews.reply.no")}</span>
  );
};
