import { Check, EyeOff, Pencil, Reply, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { ReviewActionButton } from "@/features/reviews/components/ReviewActionButton.tsx";
import {
  REVIEW_ACTIONS,
  type ReviewAction,
} from "@/features/reviews/lib/constants.ts";
import type { Review } from "@/features/reviews/types.ts";
import { REVIEW_STATUSES } from "@/shared/types.ts";

interface ReviewRowActionsProps {
  review: Review;
  onAction: (action: ReviewAction) => void;
}

export const ReviewRowActions = ({
  review,
  onAction,
}: ReviewRowActionsProps) => {
  const { t } = useTranslation();
  const hasReply = review.replyText !== null;

  return (
    <div className="flex items-center gap-1">
      {review.status === REVIEW_STATUSES.PENDING && (
        <ReviewActionButton
          label={t("reviews.actions.publish")}
          icon={Check}
          tone="green"
          onClick={() => onAction(REVIEW_ACTIONS.PUBLISH)}
        />
      )}
      <ReviewActionButton
        label={t(
          hasReply ? "reviews.actions.edit_reply" : "reviews.actions.reply",
        )}
        icon={hasReply ? Pencil : Reply}
        tone="blue"
        onClick={() => onAction(REVIEW_ACTIONS.REPLY)}
      />
      {hasReply && (
        <ReviewActionButton
          label={t("reviews.actions.delete_reply")}
          icon={Trash2}
          tone="red"
          onClick={() => onAction(REVIEW_ACTIONS.DELETE_REPLY)}
        />
      )}
      {review.status !== REVIEW_STATUSES.HIDDEN && (
        <ReviewActionButton
          label={t("reviews.actions.hide")}
          icon={EyeOff}
          tone="red"
          onClick={() => onAction(REVIEW_ACTIONS.HIDE)}
        />
      )}
    </div>
  );
};
