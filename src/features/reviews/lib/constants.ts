import {
  REVIEW_STATUSES,
  type ReviewStatus,
  STATUS_COLORS,
  type StatusColor,
} from "@/shared/types.ts";

export const REVIEW_FILTER_KEYS = [
  "status",
  "rating",
  "has_reply",
  "location_id",
] as const;

export const REVIEW_STATUS_COLORS: Record<ReviewStatus, StatusColor> = {
  [REVIEW_STATUSES.PENDING]: STATUS_COLORS.Blue,
  [REVIEW_STATUSES.PUBLISHED]: STATUS_COLORS.Green,
  [REVIEW_STATUSES.HIDDEN]: STATUS_COLORS.Red,
};

export const REVIEW_ACTIONS = {
  PUBLISH: "publish",
  REPLY: "reply",
  DELETE_REPLY: "delete_reply",
  HIDE: "hide",
} as const;

export type ReviewAction = (typeof REVIEW_ACTIONS)[keyof typeof REVIEW_ACTIONS];
