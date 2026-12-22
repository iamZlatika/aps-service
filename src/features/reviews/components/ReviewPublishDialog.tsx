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

interface ReviewPublishDialogProps {
  review: Review;
  onClose: () => void;
  onDone?: () => void;
}

export const ReviewPublishDialog = ({
  review,
  onClose,
  onDone,
}: ReviewPublishDialogProps) => {
  const { t } = useTranslation();
  const { publish, isPending } = useReviewActions();

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onEscapeKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle>{t("reviews.publish_dialog.title")}</DialogTitle>
          <DialogDescription>
            {t("reviews.publish_dialog.description")}
          </DialogDescription>
        </DialogHeader>
        <p className="max-h-60 overflow-y-auto rounded-md border bg-muted/40 p-3 text-sm whitespace-pre-line break-words [overflow-wrap:anywhere]">
          {review.text}
        </p>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button
            type="button"
            className="bg-green-600 hover:bg-green-700 text-white"
            disabled={isPending}
            onClick={() =>
              publish(review.id, {
                onSuccess: () => {
                  onClose();
                  onDone?.();
                },
              })
            }
          >
            {t("reviews.publish_dialog.submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
