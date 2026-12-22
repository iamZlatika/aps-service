import { useTranslation } from "react-i18next";

import {
  REVIEW_ACTIONS,
  type ReviewAction,
} from "@/features/reviews/lib/constants.ts";
import type { Review } from "@/features/reviews/types.ts";
import { Button } from "@/shared/components/ui/button.tsx";
import { DialogFooter } from "@/shared/components/ui/dialog.tsx";
import { REVIEW_STATUSES } from "@/shared/types.ts";

interface ReviewDetailsFooterProps {
  review: Review;
  onAction: (action: ReviewAction) => void;
}

export const ReviewDetailsFooter = ({
  review,
  onAction,
}: ReviewDetailsFooterProps) => {
  const { t } = useTranslation();
  const isPending = review.status === REVIEW_STATUSES.PENDING;
  const hasReply = review.replyText !== null;

  return (
    <DialogFooter className="gap-2 sm:gap-0">
      {review.status !== REVIEW_STATUSES.HIDDEN && (
        <Button variant="outline" onClick={() => onAction(REVIEW_ACTIONS.HIDE)}>
          {t("reviews.actions.hide")}
        </Button>
      )}
      {hasReply && (
        <Button
          variant="outline"
          onClick={() => onAction(REVIEW_ACTIONS.DELETE_REPLY)}
        >
          {t("reviews.actions.delete_reply")}
        </Button>
      )}
      <Button
        variant={isPending ? "outline" : "default"}
        onClick={() => onAction(REVIEW_ACTIONS.REPLY)}
      >
        {t(hasReply ? "reviews.actions.edit_reply" : "reviews.actions.reply")}
      </Button>
      {isPending && (
        <Button
          className="bg-green-600 hover:bg-green-700 text-white"
          onClick={() => onAction(REVIEW_ACTIONS.PUBLISH)}
        >
          {t("reviews.actions.publish")}
        </Button>
      )}
    </DialogFooter>
  );
};
