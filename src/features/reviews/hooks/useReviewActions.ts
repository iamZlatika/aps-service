import {
  useIsFetching,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import i18next from "i18next";
import { toast } from "sonner";

import { reviewsApi } from "@/features/reviews/api";
import { queryKeys } from "@/shared/api/queryKeys.ts";

type UseReviewActionsReturn = {
  reply: (
    variables: { id: number; text: string },
    options?: { onSuccess?: () => void },
  ) => void;
  deleteReply: (id: number, options?: { onSuccess?: () => void }) => void;
  publish: (id: number, options?: { onSuccess?: () => void }) => void;
  hide: (
    variables: { id: number; reason: string },
    options?: { onSuccess?: () => void },
  ) => void;
  isPending: boolean;
};

export const useReviewActions = (): UseReviewActionsReturn => {
  const queryClient = useQueryClient();
  const isRefetching = useIsFetching({ queryKey: queryKeys.reviews.all }) > 0;

  const done = (messageKey: string): void => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
    toast.success(i18next.t(messageKey));
  };

  const replyMutation = useMutation({
    mutationFn: ({ id, text }: { id: number; text: string }) =>
      reviewsApi.reply(id, text),
    onSuccess: () => done("reviews.actions.reply_success"),
  });

  const deleteReplyMutation = useMutation({
    mutationFn: (id: number) => reviewsApi.deleteReply(id),
    onSuccess: () => done("reviews.actions.delete_reply_success"),
  });

  const publishMutation = useMutation({
    mutationFn: (id: number) => reviewsApi.publish(id),
    onSuccess: () => done("reviews.actions.publish_success"),
  });

  const hideMutation = useMutation({
    mutationFn: ({ id, reason }: { id: number; reason: string }) =>
      reviewsApi.hide(id, reason),
    onSuccess: () => done("reviews.actions.hide_success"),
  });

  return {
    reply: replyMutation.mutate,
    deleteReply: (id, options) => deleteReplyMutation.mutate(id, options),
    publish: (id, options) => publishMutation.mutate(id, options),
    hide: hideMutation.mutate,
    isPending:
      isRefetching ||
      replyMutation.isPending ||
      deleteReplyMutation.isPending ||
      publishMutation.isPending ||
      hideMutation.isPending,
  };
};
