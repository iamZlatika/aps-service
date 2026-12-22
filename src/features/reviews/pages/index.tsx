import { reviewsApi } from "@/features/reviews/api";
import { ReviewsFilterBar } from "@/features/reviews/components/ReviewsFilterBar.tsx";
import { buildReviewColumns } from "@/features/reviews/pages/columns.tsx";
import { queryKeys } from "@/shared/api/queryKeys.ts";
import { SmartTable } from "@/widgets/table";

const REVIEW_FILTER_KEYS = ["status", "rating", "has_reply", "location_id"];

const ReviewsPage = () => (
  <SmartTable
    titleKey="reviews.title"
    api={reviewsApi.list}
    queryKeyFn={queryKeys.reviews.list}
    searchPlaceholder=""
    columns={buildReviewColumns()}
    filterBar={<ReviewsFilterBar />}
    extraFilterKeys={REVIEW_FILTER_KEYS}
  />
);

export default ReviewsPage;
