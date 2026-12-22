import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { ABILITIES } from "@/features/auth/abilities.ts";
import { useAuth } from "@/features/auth/hooks/useAuth.ts";
import {
  AuthorCell,
  OrderCell,
  RatingCell,
  ReviewStatusBadge,
} from "@/features/reviews/components/ReviewCells.tsx";
import { ReviewDetailsFooter } from "@/features/reviews/components/ReviewDetailsFooter.tsx";
import { useReviewLocations } from "@/features/reviews/hooks/useReviewLocations.ts";
import type { ReviewAction } from "@/features/reviews/lib/constants.ts";
import type { Review, ReviewUser } from "@/features/reviews/types.ts";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog.tsx";
import { formatDateTime } from "@/shared/lib/utils.ts";

interface ReviewDetailsDialogProps {
  review: Review | null;
  onClose: () => void;
  onAction: (action: ReviewAction) => void;
}

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
    <span className="text-sm text-muted-foreground sm:w-40 sm:shrink-0">
      {label}
    </span>
    <span className="min-w-0 text-sm break-words [overflow-wrap:anywhere]">
      {children}
    </span>
  </div>
);

const withDate = (user: ReviewUser | null, date: string | null) =>
  [user?.name, formatDateTime(date)].filter(Boolean).join(", ");

export const ReviewDetailsDialog = ({
  review,
  onClose,
  onAction,
}: ReviewDetailsDialogProps) => {
  const { t } = useTranslation();
  const { locations } = useReviewLocations();
  const { can } = useAuth();

  if (!review) {
    return null;
  }

  const location = locations.find((item) => item.id === review.locationId);
  const device = review.showsDevice
    ? [
        review.device?.deviceType,
        review.device?.manufacturer,
        review.device?.deviceModel,
        review.device?.issueType,
      ]
        .filter(Boolean)
        .join(", ")
    : "";
  const replied = withDate(review.repliedBy, review.repliedAt);
  const hidden = withDate(review.moderatedBy, review.hiddenAt);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto focus:outline-none sm:max-w-2xl"
        // Focus the card itself, so that no button is outlined on open.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>{t("reviews.details.title")}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <AuthorCell review={review} />
            <ReviewStatusBadge status={review.status} />
          </div>

          <div className="flex items-center gap-3">
            <RatingCell rating={review.rating} />
            <span className="text-sm text-muted-foreground">
              {formatDateTime(review.createdAt)}
            </span>
          </div>

          <p className="text-sm whitespace-pre-line break-words">
            {review.text}
          </p>

          {review.replyText !== null && (
            <div className="rounded-md border bg-muted/40 p-3">
              <Row label={t("reviews.details.reply_text")}>
                <span className="whitespace-pre-line">{review.replyText}</span>
              </Row>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {review.orderId !== null && (
              <Row label={t("reviews.table.order")}>
                <OrderCell review={review} />
              </Row>
            )}
            {device && <Row label={t("reviews.details.device")}>{device}</Row>}
            <Row label={t("reviews.table.location")}>
              {review.locationId === null ? (
                <span>
                  —{" "}
                  <span className="text-muted-foreground">
                    {t("reviews.details.no_location")}
                  </span>
                </span>
              ) : (
                (location?.name ?? `#${review.locationId}`)
              )}
            </Row>
          </div>

          <div className="flex flex-col gap-2 border-t pt-3">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              {t("reviews.details.service")}
            </p>
            <Row label={t("reviews.details.affects_rating")}>
              {review.affectsRating
                ? t("reviews.details.yes")
                : t("reviews.details.no")}
            </Row>
            {review.submittedIp && (
              <Row label={t("reviews.details.ip")}>{review.submittedIp}</Row>
            )}
            {review.publishedAt && (
              <Row label={t("reviews.details.published")}>
                {formatDateTime(review.publishedAt)}
              </Row>
            )}
            {replied && (
              <Row label={t("reviews.details.replied")}>{replied}</Row>
            )}
            {hidden && <Row label={t("reviews.details.hidden")}>{hidden}</Row>}
            {review.moderationReason && (
              <Row label={t("reviews.details.reason")}>
                <span className="whitespace-pre-line">
                  {review.moderationReason}
                </span>
              </Row>
            )}
          </div>

          {can(ABILITIES.REVIEWS_MANAGE) && (
            <ReviewDetailsFooter review={review} onAction={onAction} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
