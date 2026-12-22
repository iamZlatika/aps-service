import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { useReviewActions } from "@/features/reviews/hooks/useReviewActions.ts";
import {
  REPLY_MAX,
  type ReplyFormValues,
  type ReplySchema,
  replySchema,
} from "@/features/reviews/lib/schema.ts";
import type { Review } from "@/features/reviews/types.ts";
import { Button } from "@/shared/components/ui/button.tsx";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog.tsx";
import { Label } from "@/shared/components/ui/label.tsx";
import { Textarea } from "@/shared/components/ui/textarea.tsx";

interface ReviewReplyDialogProps {
  review: Review;
  onClose: () => void;
  onDone?: () => void;
}

export const ReviewReplyDialog = ({
  review,
  onClose,
  onDone,
}: ReviewReplyDialogProps) => {
  const { t } = useTranslation();
  const { reply, isPending } = useReviewActions();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ReplyFormValues, unknown, ReplySchema>({
    resolver: zodResolver(replySchema()),
    defaultValues: { text: review.replyText ?? "" },
  });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onEscapeKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle>
            {review.replyText === null
              ? t("reviews.reply_dialog.title")
              : t("reviews.reply_dialog.title_edit")}
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(({ text }) =>
            reply(
              { id: review.id, text },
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
            <Label htmlFor="review-reply-text">
              {t("reviews.reply_dialog.text")}
            </Label>
            <Textarea
              id="review-reply-text"
              rows={5}
              className="resize-none"
              maxLength={REPLY_MAX}
              autoFocus
              {...register("text")}
            />
            <p className="text-right text-xs text-muted-foreground">
              {(watch("text") ?? "").length}/{REPLY_MAX}
            </p>
            {errors.text && (
              <p className="text-sm text-destructive">{errors.text.message}</p>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white"
              disabled={isPending}
            >
              {t("reviews.reply_dialog.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
