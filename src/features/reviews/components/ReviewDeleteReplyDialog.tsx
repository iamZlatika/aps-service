import { useTranslation } from "react-i18next";

import { useReviewActions } from "@/features/reviews/hooks/useReviewActions.ts";
import type { Review } from "@/features/reviews/types.ts";
import { Button } from "@/shared/components/ui/button.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog.tsx";

interface ReviewDeleteReplyDialogProps {
  review: Review;
  onClose: () => void;
  onDone?: () => void;
}

export const ReviewDeleteReplyDialog = ({
  review,
  onClose,
  onDone,
}: ReviewDeleteReplyDialogProps) => {
  const { t } = useTranslation();
  const { deleteReply, isPending } = useReviewActions();

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onEscapeKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle>{t("reviews.delete_reply.title")}</DialogTitle>
          <DialogDescription>
            {t("reviews.delete_reply.description")}
          </DialogDescription>
        </DialogHeader>
        <p className="max-h-60 overflow-y-auto rounded-md border bg-muted/40 p-3 text-sm whitespace-pre-line break-words">
          {review.replyText}
        </p>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={() =>
              deleteReply(review.id, {
                onSuccess: () => {
                  onClose();
                  onDone?.();
                },
              })
            }
          >
            {t("reviews.delete_reply.submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
