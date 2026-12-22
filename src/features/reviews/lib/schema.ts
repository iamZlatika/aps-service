import i18next from "i18next";
import { z } from "zod";

export const REPLY_MAX = 2000;
export const HIDE_REASON_MAX = 1000;

export const replySchema = () =>
  z.object({
    text: z
      .string()
      .trim()
      .min(1, i18next.t("validation.field_required"))
      .max(
        REPLY_MAX,
        i18next.t("validation.description_max", { count: REPLY_MAX }),
      ),
  });

export type ReplySchema = z.infer<ReturnType<typeof replySchema>>;
export type ReplyFormValues = z.input<ReturnType<typeof replySchema>>;

export const hideSchema = () =>
  z.object({
    reason: z
      .string()
      .trim()
      .min(1, i18next.t("validation.field_required"))
      .max(
        HIDE_REASON_MAX,
        i18next.t("validation.description_max", { count: HIDE_REASON_MAX }),
      ),
  });

export type HideSchema = z.infer<ReturnType<typeof hideSchema>>;
export type HideFormValues = z.input<ReturnType<typeof hideSchema>>;
