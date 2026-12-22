import type {
  PaginatedReviewsDto,
  ReviewDto,
} from "@/features/reviews/api/dto.ts";
import type { Review } from "@/features/reviews/types.ts";
import type { PaginatedResponse } from "@/widgets/table/models/types.ts";

export function mapReviewDtoToReview(dto: ReviewDto): Review {
  return {
    id: dto.id,
    orderId: dto.order_id,
    orderNumber: dto.order_number ?? null,
    customerId: dto.customer_id,
    locationId: dto.location_id,
    authorName: dto.author_name,
    authorBadge: dto.author_badge,
    rating: dto.rating,
    text: dto.text,
    showsDevice: dto.shows_device,
    device: dto.device_snapshot && {
      deviceType: dto.device_snapshot.device_type,
      manufacturer: dto.device_snapshot.manufacturer,
      deviceModel: dto.device_snapshot.device_model,
      issueType: dto.device_snapshot.issue_type,
    },
    affectsRating: dto.affects_rating,
    status: dto.status,
    publishedAt: dto.published_at,
    replyText: dto.reply_text,
    repliedAt: dto.replied_at,
    repliedBy: dto.replied_by,
    moderationReason: dto.moderation_reason,
    hiddenAt: dto.hidden_at,
    moderatedBy: dto.moderated_by,
    submittedIp: dto.submitted_ip,
    createdAt: dto.created_at,
  };
}

export function mapPaginatedReviewsDtoToResponse(
  dto: PaginatedReviewsDto,
): PaginatedResponse<Review> {
  return {
    items: dto.data.map(mapReviewDtoToReview),
    meta: {
      currentPage: dto.meta.current_page,
      lastPage: dto.meta.last_page,
      total: dto.meta.total,
    },
  };
}
