import type { ReviewAuthorBadge, ReviewStatus } from "@/shared/types.ts";

export type ReviewUser = {
  id: number;
  name: string;
};

export type ReviewDevice = {
  deviceType: string | null;
  manufacturer: string | null;
  deviceModel: string | null;
  issueType: string | null;
};

export type Review = {
  id: number;
  orderId: number | null;
  orderNumber: string | null;
  customerId: number | null;
  locationId: number | null;
  authorName: string;
  authorBadge: ReviewAuthorBadge;
  rating: number;
  text: string;
  showsDevice: boolean;
  device: ReviewDevice | null;
  affectsRating: boolean;
  status: ReviewStatus;
  publishedAt: string | null;
  replyText: string | null;
  repliedAt: string | null;
  repliedBy: ReviewUser | null;
  moderationReason: string | null;
  hiddenAt: string | null;
  moderatedBy: ReviewUser | null;
  submittedIp: string | null;
  createdAt: string;
};
