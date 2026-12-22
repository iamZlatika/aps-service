import { ReviewDeleteReplyDialog } from "@/features/reviews/components/ReviewDeleteReplyDialog.tsx";
import { ReviewHideDialog } from "@/features/reviews/components/ReviewHideDialog.tsx";
import { ReviewPublishDialog } from "@/features/reviews/components/ReviewPublishDialog.tsx";
import { ReviewReplyDialog } from "@/features/reviews/components/ReviewReplyDialog.tsx";
import {
  REVIEW_ACTIONS,
  type ReviewAction,
} from "@/features/reviews/lib/constants.ts";
import type { Review } from "@/features/reviews/types.ts";

const ACTION_DIALOGS = {
  [REVIEW_ACTIONS.PUBLISH]: ReviewPublishDialog,
  [REVIEW_ACTIONS.REPLY]: ReviewReplyDialog,
  [REVIEW_ACTIONS.DELETE_REPLY]: ReviewDeleteReplyDialog,
  [REVIEW_ACTIONS.HIDE]: ReviewHideDialog,
} as const;

interface ReviewActionDialogProps {
  review: Review;
  action: ReviewAction;
  onClose: () => void;
  onDone: () => void;
}

export const ReviewActionDialog = ({
  action,
  ...dialogProps
}: ReviewActionDialogProps) => {
  const Dialog = ACTION_DIALOGS[action];

  return <Dialog {...dialogProps} />;
};
