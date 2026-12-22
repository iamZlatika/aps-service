import {
  PaginatedReviewsDtoSchema,
  ReviewDtoSchema,
} from "@/features/reviews/api/dto.ts";
import { REVIEWS_API } from "@/features/reviews/api/endpoints.ts";
import {
  mapPaginatedReviewsDtoToResponse,
  mapReviewDtoToReview,
} from "@/features/reviews/lib/adapters.ts";
import type { Review } from "@/features/reviews/types.ts";
import { buildPaginatedParams, del, get, post } from "@/shared/api/api.ts";
import { parseDto } from "@/shared/api/parseDto.ts";
import type { SortType } from "@/widgets/table/hooks/useSortParams.ts";
import type { PaginatedResponse } from "@/widgets/table/models/types.ts";

export const reviewsApi = {
  list: {
    getAll: async (
      page = 1,
      perPage = 20,
      sortColumn?: string | null,
      sortType?: SortType,
      filters?: Record<string, string>,
    ): Promise<PaginatedResponse<Review>> => {
      const params = buildPaginatedParams(
        page,
        perPage,
        sortColumn,
        sortType,
        filters ?? {},
      );
      const response = await get(`${REVIEWS_API.list()}?${params.toString()}`);
      return mapPaginatedReviewsDtoToResponse(
        parseDto(PaginatedReviewsDtoSchema, response),
      );
    },
  },

  reply: async (id: number, text: string): Promise<Review> => {
    const response = await post<{ text: string }, { data: unknown }>(
      REVIEWS_API.reply(id),
      { text },
    );
    return mapReviewDtoToReview(parseDto(ReviewDtoSchema, response.data));
  },

  deleteReply: async (id: number): Promise<Review> => {
    const response = await del<{ data: unknown }>(REVIEWS_API.reply(id));
    return mapReviewDtoToReview(parseDto(ReviewDtoSchema, response.data));
  },

  publish: async (id: number): Promise<Review> => {
    const response = await post<undefined, { data: unknown }>(
      REVIEWS_API.publish(id),
    );
    return mapReviewDtoToReview(parseDto(ReviewDtoSchema, response.data));
  },

  hide: async (id: number, reason: string): Promise<Review> => {
    const response = await post<{ reason: string }, { data: unknown }>(
      REVIEWS_API.hide(id),
      { reason },
    );
    return mapReviewDtoToReview(parseDto(ReviewDtoSchema, response.data));
  },
};
