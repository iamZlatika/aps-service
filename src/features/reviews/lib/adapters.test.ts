import { describe, expect, it } from "vitest";

import type { ReviewDto } from "@/features/reviews/api/dto.ts";
import {
  mapPaginatedReviewsDtoToResponse,
  mapReviewDtoToReview,
} from "@/features/reviews/lib/adapters.ts";

const baseDto: ReviewDto = {
  id: 1,
  order_id: 10,
  customer_id: 20,
  location_id: 30,
  author_name: "Іван",
  author_badge: "customer",
  rating: 5,
  text: "Дякую",
  shows_device: true,
  device_snapshot: null,
  affects_rating: true,
  status: "published",
  published_at: "2026-12-01T10:00:00.000000Z",
  reply_text: null,
  replied_at: null,
  replied_by: null,
  moderation_reason: null,
  hidden_at: null,
  moderated_by: null,
  submitted_ip: "127.0.0.1",
  created_at: "2026-12-01T09:00:00.000000Z",
};

describe("mapReviewDtoToReview", () => {
  it("maps an anonymous review with no order, no branch and no device", () => {
    const review = mapReviewDtoToReview({
      ...baseDto,
      order_id: null,
      customer_id: null,
      location_id: null,
      device_snapshot: null,
      published_at: null,
      affects_rating: false,
      status: "pending",
    });
    expect(review.orderId).toBeNull();
    expect(review.customerId).toBeNull();
    expect(review.locationId).toBeNull();
    expect(review.device).toBeNull();
    expect(review.publishedAt).toBeNull();
    expect(review.affectsRating).toBe(false);
  });

  it("maps a device snapshot with a missing model", () => {
    const review = mapReviewDtoToReview({
      ...baseDto,
      device_snapshot: {
        device_type: "phone",
        manufacturer: "Samsung",
        device_model: null,
        issue_type: "не вмикається",
      },
    });
    expect(review.device).toEqual({
      deviceType: "phone",
      manufacturer: "Samsung",
      deviceModel: null,
      issueType: "не вмикається",
    });
  });

  it("maps reply author and moderator", () => {
    const review = mapReviewDtoToReview({
      ...baseDto,
      replied_by: { id: 3, name: "Олена" },
      moderated_by: null,
    });
    expect(review.repliedBy?.name).toBe("Олена");
    expect(review.moderatedBy).toBeNull();
  });
});

describe("mapPaginatedReviewsDtoToResponse", () => {
  it("takes total and lastPage from meta", () => {
    const response = mapPaginatedReviewsDtoToResponse({
      data: [baseDto],
      meta: { current_page: 2, per_page: 20, total: 41, last_page: 3 },
    });
    expect(response.items).toHaveLength(1);
    expect(response.meta).toEqual({ currentPage: 2, lastPage: 3, total: 41 });
  });
});
