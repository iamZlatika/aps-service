import { z } from "zod";

import { zodEnumFromConst } from "@/shared/lib/zod-helpers.ts";
import { REVIEW_AUTHOR_BADGES, REVIEW_STATUSES } from "@/shared/types.ts";

const ReviewUserDtoSchema = z.object({
  id: z.number(),
  name: z.string(),
});

const ReviewDeviceSnapshotDtoSchema = z.object({
  device_type: z.string().nullable(),
  manufacturer: z.string().nullable(),
  device_model: z.string().nullable(),
  issue_type: z.string().nullable(),
});

export const ReviewDtoSchema = z.object({
  id: z.number(),
  order_id: z.number().nullable(),
  // Newer than the rest of the payload: a backend without it must not break the list.
  order_number: z.string().nullish(),
  customer_id: z.number().nullable(),
  location_id: z.number().nullable(),
  author_name: z.string(),
  author_badge: zodEnumFromConst(REVIEW_AUTHOR_BADGES),
  rating: z.number(),
  text: z.string(),
  shows_device: z.boolean(),
  device_snapshot: ReviewDeviceSnapshotDtoSchema.nullable(),
  affects_rating: z.boolean(),
  status: zodEnumFromConst(REVIEW_STATUSES),
  published_at: z.iso.datetime().nullable(),
  reply_text: z.string().nullable(),
  replied_at: z.iso.datetime().nullable(),
  replied_by: ReviewUserDtoSchema.nullable(),
  moderation_reason: z.string().nullable(),
  hidden_at: z.iso.datetime().nullable(),
  moderated_by: ReviewUserDtoSchema.nullable(),
  submitted_ip: z.string().nullable(),
  created_at: z.iso.datetime(),
});
export type ReviewDto = z.infer<typeof ReviewDtoSchema>;

const ReviewsPaginationMetaDtoSchema = z.object({
  current_page: z.number(),
  per_page: z.number(),
  total: z.number(),
  last_page: z.number(),
});

export const PaginatedReviewsDtoSchema = z.object({
  data: z.array(ReviewDtoSchema),
  meta: ReviewsPaginationMetaDtoSchema,
});
export type PaginatedReviewsDto = z.infer<typeof PaginatedReviewsDtoSchema>;
