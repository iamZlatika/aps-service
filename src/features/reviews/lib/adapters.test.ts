import { describe, expect, it } from "vitest";

import { type ReviewDto, ReviewDtoSchema } from "@/features/reviews/api/dto.ts";
import {
  mapPaginatedReviewsDtoToResponse,
  mapReviewDtoToReview,
} from "@/features/reviews/lib/adapters.ts";

const baseDto: ReviewDto = {
  id: 1,
  order_id: 10,
  order_number: "APS-0046-003041",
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

describe("mapReviewDtoToReview full mapping", () => {
  it("maps every field of a populated review", () => {
    const dto: ReviewDto = {
      ...baseDto,
      author_badge: "regular_customer",
      rating: 4,
      shows_device: true,
      device_snapshot: {
        device_type: "phone",
        manufacturer: "Samsung",
        device_model: "A54",
        issue_type: "екран",
      },
      reply_text: "Дякуємо",
      replied_at: "2026-12-02T10:00:00.000000Z",
      replied_by: { id: 3, name: "Олена" },
      moderation_reason: "спам",
      hidden_at: "2026-12-03T10:00:00.000000Z",
      moderated_by: { id: 4, name: "Петро" },
      status: "hidden",
    };
    expect(mapReviewDtoToReview(dto)).toEqual({
      id: 1,
      orderId: 10,
      orderNumber: "APS-0046-003041",
      customerId: 20,
      locationId: 30,
      authorName: "Іван",
      authorBadge: "regular_customer",
      rating: 4,
      text: "Дякую",
      showsDevice: true,
      device: {
        deviceType: "phone",
        manufacturer: "Samsung",
        deviceModel: "A54",
        issueType: "екран",
      },
      affectsRating: true,
      status: "hidden",
      publishedAt: "2026-12-01T10:00:00.000000Z",
      replyText: "Дякуємо",
      repliedAt: "2026-12-02T10:00:00.000000Z",
      repliedBy: { id: 3, name: "Олена" },
      moderationReason: "спам",
      hiddenAt: "2026-12-03T10:00:00.000000Z",
      moderatedBy: { id: 4, name: "Петро" },
      submittedIp: "127.0.0.1",
      createdAt: "2026-12-01T09:00:00.000000Z",
    });
  });
});

describe("ReviewDtoSchema", () => {
  it("accepts a full payload with Laravel timestamps", () => {
    expect(ReviewDtoSchema.safeParse(baseDto).success).toBe(true);
  });

  it("accepts an anonymous review with every nullable field null", () => {
    const anonymous = {
      ...baseDto,
      order_id: null,
      customer_id: null,
      location_id: null,
      device_snapshot: null,
      published_at: null,
      reply_text: null,
      replied_at: null,
      replied_by: null,
      moderation_reason: null,
      hidden_at: null,
      moderated_by: null,
      submitted_ip: null,
      status: "pending",
    };
    expect(ReviewDtoSchema.safeParse(anonymous).success).toBe(true);
  });

  it("accepts a payload without the order number", () => {
    const { order_number: _omitted, ...rest } = baseDto;
    const dto = ReviewDtoSchema.parse(rest);
    expect(mapReviewDtoToReview(dto).orderNumber).toBeNull();
  });

  it("rejects a payload missing a required field", () => {
    const { author_badge: _omitted, ...rest } = baseDto;
    expect(ReviewDtoSchema.safeParse(rest).success).toBe(false);
  });

  it("treats a snapshot as four keys with nulls, not omitted keys", () => {
    const allNull = {
      device_type: null,
      manufacturer: null,
      device_model: null,
      issue_type: null,
    };
    expect(
      ReviewDtoSchema.safeParse({ ...baseDto, device_snapshot: allNull })
        .success,
    ).toBe(true);
    expect(
      ReviewDtoSchema.safeParse({
        ...baseDto,
        device_snapshot: { device_type: "phone", manufacturer: "Samsung" },
      }).success,
    ).toBe(false);
  });
});
