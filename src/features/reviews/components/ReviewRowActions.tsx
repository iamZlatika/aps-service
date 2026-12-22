import { Check, EyeOff, Pencil, Reply, Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ReviewActionButton } from "@/features/reviews/components/ReviewActionButton.tsx";
import { ReviewDeleteReplyDialog } from "@/features/reviews/components/ReviewDeleteReplyDialog.tsx";
import { ReviewHideDialog } from "@/features/reviews/components/ReviewHideDialog.tsx";
import { ReviewPublishDialog } from "@/features/reviews/components/ReviewPublishDialog.tsx";
import { ReviewReplyDialog } from "@/features/reviews/components/ReviewReplyDialog.tsx";
import { useReviewActions } from "@/features/reviews/hooks/useReviewActions.ts";
import type { Review } from "@/features/reviews/types.ts";
import { cn } from "@/shared/lib/utils.ts";
import { REVIEW_STATUSES } from "@/shared/types.ts";

interface ReviewRowActionsProps {
  review: Review;
  /** Icons with hints in the table, icons with text in the review card. */
  showLabels?: boolean;
  onDone?: () => void;
}

export const ReviewRowActions = ({
  review,
  showLabels = false,
  onDone,
}: ReviewRowActionsProps) => {
  const { t } = useTranslation();
  const { isPending } = useReviewActions();
  const [isReplying, setIsReplying] = useState(false);
  const [isHiding, setIsHiding] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  return (
    <div
      className={cn(
        "flex items-center",
        showLabels ? "flex-wrap gap-2" : "gap-1",
      )}
    >
      {review.status === REVIEW_STATUSES.PENDING && (
        <ReviewActionButton
          label={t("reviews.actions.publish")}
          icon={Check}
          tone="green"
          showLabel={showLabels}
          disabled={isPending}
          onClick={() => setIsPublishing(true)}
        />
      )}
      <ReviewActionButton
        label={
          review.replyText === null
            ? t("reviews.actions.reply")
            : t("reviews.actions.edit_reply")
        }
        icon={review.replyText === null ? Reply : Pencil}
        tone="blue"
        showLabel={showLabels}
        disabled={isPending}
        onClick={() => setIsReplying(true)}
      />
      {review.replyText !== null && (
        <ReviewActionButton
          label={t("reviews.actions.delete_reply")}
          icon={Trash2}
          tone="red"
          showLabel={showLabels}
          disabled={isPending}
          onClick={() => setIsDeleting(true)}
        />
      )}
      {review.status !== REVIEW_STATUSES.HIDDEN && (
        <ReviewActionButton
          label={t("reviews.actions.hide")}
          icon={EyeOff}
          tone="red"
          showLabel={showLabels}
          disabled={isPending}
          onClick={() => setIsHiding(true)}
        />
      )}
      {isDeleting && (
        <div onClick={(e) => e.stopPropagation()}>
          <ReviewDeleteReplyDialog
            review={review}
            onClose={() => setIsDeleting(false)}
            onDone={onDone}
          />
        </div>
      )}
      {isPublishing && (
        <div onClick={(e) => e.stopPropagation()}>
          <ReviewPublishDialog
            review={review}
            onClose={() => setIsPublishing(false)}
            onDone={onDone}
          />
        </div>
      )}
      {isReplying && (
        <div onClick={(e) => e.stopPropagation()}>
          <ReviewReplyDialog
            review={review}
            onClose={() => setIsReplying(false)}
            onDone={onDone}
          />
        </div>
      )}
      {isHiding && (
        <div onClick={(e) => e.stopPropagation()}>
          <ReviewHideDialog
            review={review}
            onClose={() => setIsHiding(false)}
            onDone={onDone}
          />
        </div>
      )}
    </div>
  );
};
