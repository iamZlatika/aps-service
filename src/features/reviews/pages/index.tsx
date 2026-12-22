import { useState } from "react";

import { ABILITIES } from "@/features/auth/abilities.ts";
import { useAuth } from "@/features/auth/hooks/useAuth.ts";
import { reviewsApi } from "@/features/reviews/api";
import { ReviewActionDialog } from "@/features/reviews/components/ReviewActionDialog.tsx";
import { ReviewDetailsDialog } from "@/features/reviews/components/ReviewDetailsDialog.tsx";
import { ReviewRowActions } from "@/features/reviews/components/ReviewRowActions.tsx";
import { ReviewsFilterBar } from "@/features/reviews/components/ReviewsFilterBar.tsx";
import {
  REVIEW_FILTER_KEYS,
  type ReviewAction,
} from "@/features/reviews/lib/constants.ts";
import { buildReviewColumns } from "@/features/reviews/pages/columns.tsx";
import type { Review } from "@/features/reviews/types.ts";
import { queryKeys } from "@/shared/api/queryKeys.ts";
import { SmartTable } from "@/widgets/table";

type ActiveAction = { review: Review; action: ReviewAction };

const ReviewsPage = () => {
  const [selected, setSelected] = useState<Review | null>(null);
  const [active, setActive] = useState<ActiveAction | null>(null);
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
        extraFilterKeys={[...REVIEW_FILTER_KEYS]}
        onRowClick={setSelected}
        renderRowActions={
          canManage
            ? (review) => (
                <ReviewRowActions
                  review={review}
                  onAction={(action) => setActive({ review, action })}
                />
              )
            : undefined
        }
      />
      {/* One window at a time: the card gives way to the action and comes back on cancel. */}
      <ReviewDetailsDialog
        review={active ? null : selected}
        onClose={() => setSelected(null)}
        onAction={(action) =>
          selected && setActive({ review: selected, action })
        }
      />
      {active && (
        <ReviewActionDialog
          review={active.review}
          action={active.action}
          onClose={() => setActive(null)}
          onDone={() => setSelected(null)}
        />
      )}
    </>
  );
};

export default ReviewsPage;
