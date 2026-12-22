import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ReviewDeleteReplyDialog } from "@/features/reviews/components/ReviewDeleteReplyDialog.tsx";
import { ReviewHideDialog } from "@/features/reviews/components/ReviewHideDialog.tsx";
import { ReviewPublishDialog } from "@/features/reviews/components/ReviewPublishDialog.tsx";
import { ReviewReplyDialog } from "@/features/reviews/components/ReviewReplyDialog.tsx";
import { useReviewActions } from "@/features/reviews/hooks/useReviewActions.ts";
import type { Review } from "@/features/reviews/types.ts";
import { Button } from "@/shared/components/ui/button.tsx";
import { REVIEW_STATUSES } from "@/shared/types.ts";

interface ReviewRowActionsProps {
  review: Review;
  onDone?: () => void;
}

export const ReviewRowActions = ({ review, onDone }: ReviewRowActionsProps) => {
  const { t } = useTranslation();
  const { isPending } = useReviewActions();
  const [isReplying, setIsReplying] = useState(false);
  const [isHiding, setIsHiding] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="outline"
        disabled={isPending}
        onClick={(e) => {
          e.stopPropagation();
          setIsReplying(true);
        }}
      >
        {review.replyText === null
          ? t("reviews.actions.reply")
          : t("reviews.actions.edit_reply")}
      </Button>
      {review.replyText !== null && (
        <Button
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={(e) => {
            e.stopPropagation();
            setIsDeleting(true);
          }}
        >
          {t("reviews.actions.delete_reply")}
        </Button>
      )}
      {review.status === REVIEW_STATUSES.PENDING && (
        <Button
          size="sm"
          disabled={isPending}
          onClick={(e) => {
            e.stopPropagation();
            setIsPublishing(true);
          }}
        >
          {t("reviews.actions.publish")}
        </Button>
      )}
      {review.status !== REVIEW_STATUSES.HIDDEN && (
        <Button
          size="sm"
          variant="destructive"
          disabled={isPending}
          onClick={(e) => {
            e.stopPropagation();
            setIsHiding(true);
          }}
        >
          {t("reviews.actions.hide")}
        </Button>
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
