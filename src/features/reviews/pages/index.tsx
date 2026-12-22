import { useState } from "react";

import { ABILITIES } from "@/features/auth/abilities.ts";
import { useAuth } from "@/features/auth/hooks/useAuth.ts";
import { reviewsApi } from "@/features/reviews/api";
import { ReviewDetailsDialog } from "@/features/reviews/components/ReviewDetailsDialog.tsx";
import { ReviewRowActions } from "@/features/reviews/components/ReviewRowActions.tsx";
import { ReviewsFilterBar } from "@/features/reviews/components/ReviewsFilterBar.tsx";
import { buildReviewColumns } from "@/features/reviews/pages/columns.tsx";
import type { Review } from "@/features/reviews/types.ts";
import { queryKeys } from "@/shared/api/queryKeys.ts";
import { SmartTable } from "@/widgets/table";

const REVIEW_FILTER_KEYS = ["status", "rating", "has_reply", "location_id"];

const ReviewsPage = () => {
  const [selected, setSelected] = useState<Review | null>(null);
  const { can } = useAuth();
  const canManage = can(ABILITIES.REVIEWS_MANAGE);

  return (
    <>
      <SmartTable
        titleKey="reviews.title"
        api={reviewsApi.list}
        queryKeyFn={queryKeys.reviews.list}
        searchPlaceholder="reviews.title"
        columns={buildReviewColumns()}
        filterBar={<ReviewsFilterBar />}
        extraFilterKeys={REVIEW_FILTER_KEYS}
        onRowClick={setSelected}
        renderRowActions={
          canManage
            ? (review) => <ReviewRowActions review={review} />
            : undefined
        }
      />
      <ReviewDetailsDialog
        review={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
};

export default ReviewsPage;
