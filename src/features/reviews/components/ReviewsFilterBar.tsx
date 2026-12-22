import { useTranslation } from "react-i18next";

import { useReviewLocations } from "@/features/reviews/hooks/useReviewLocations.ts";
import { REVIEW_FILTER_KEYS } from "@/features/reviews/lib/constants.ts";
import { ClearFiltersButton } from "@/features/warehouse/components/ClearFiltersButton.tsx";
import { FilterSelect } from "@/features/warehouse/components/FilterSelect.tsx";
import { REVIEW_STATUSES } from "@/shared/types.ts";

const RATINGS = ["5", "4", "3", "2", "1"] as const;
const HAS_REPLY_YES = "1";
const HAS_REPLY_NO = "0";

export const ReviewsFilterBar = () => {
  const { t } = useTranslation();
  const { locations } = useReviewLocations();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterSelect
        filterKey="status"
        allLabel={t("reviews.filters.all_statuses")}
        options={Object.values(REVIEW_STATUSES).map((status) => ({
          value: status,
          label: t(`reviews.statuses.${status}`),
        }))}
      />
      <FilterSelect
        filterKey="rating"
        allLabel={t("reviews.filters.all_ratings")}
        options={RATINGS.map((rating) => ({
          value: rating,
          label: `${rating} ★`,
        }))}
      />
      <FilterSelect
        filterKey="has_reply"
        allLabel={t("reviews.filters.all_replies")}
        options={[
          { value: HAS_REPLY_YES, label: t("reviews.filters.with_reply") },
          { value: HAS_REPLY_NO, label: t("reviews.filters.without_reply") },
        ]}
      />
      <FilterSelect
        filterKey="location_id"
        allLabel={t("reviews.filters.all_locations")}
        options={locations.map((location) => ({
          value: String(location.id),
          label: location.name,
        }))}
      />
      <ClearFiltersButton filterKeys={REVIEW_FILTER_KEYS} />
    </div>
  );
};
