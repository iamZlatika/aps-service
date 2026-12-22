import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { useReviewActions } from "@/features/reviews/hooks/useReviewActions.ts";
import {
  HIDE_REASON_MAX,
  type HideFormValues,
  type HideSchema,
  hideSchema,
} from "@/features/reviews/lib/schema.ts";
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
import { Label } from "@/shared/components/ui/label.tsx";
import { Textarea } from "@/shared/components/ui/textarea.tsx";

interface ReviewHideDialogProps {
  review: Review;
  onClose: () => void;
  onDone?: () => void;
}

export const ReviewHideDialog = ({
  review,
  onClose,
  onDone,
}: ReviewHideDialogProps) => {
  const { t } = useTranslation();
  const { hide, isPending } = useReviewActions();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<HideFormValues, unknown, HideSchema>({
    resolver: zodResolver(hideSchema()),
    defaultValues: { reason: "" },
  });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onEscapeKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle>{t("reviews.hide.title")}</DialogTitle>
          <DialogDescription>
            {t("reviews.hide.irreversible")}
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(({ reason }) =>
            hide(
              { id: review.id, reason },
              {
                onSuccess: () => {
                  onClose();
                  onDone?.();
                },
              },
            ),
          )}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <Label htmlFor="review-hide-reason">
              {t("reviews.hide.reason")}
            </Label>
            <Textarea
              id="review-hide-reason"
              rows={4}
              className="resize-none"
              maxLength={HIDE_REASON_MAX}
              autoFocus
              {...register("reason")}
            />
            <p className="text-right text-xs text-muted-foreground">
              {(watch("reason") ?? "").length}/{HIDE_REASON_MAX}
            </p>
            {errors.reason && (
              <p className="text-sm text-destructive">
                {errors.reason.message}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" variant="destructive" disabled={isPending}>
              {t("reviews.hide.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
