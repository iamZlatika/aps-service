import { useTranslation } from "react-i18next";

import { FilterSlot } from "@/features/billing/components/FilterSlot.tsx";
import { useReviewLocations } from "@/features/reviews/hooks/useReviewLocations.ts";
import { LocationCheckboxGroup } from "@/shared/components/common/LocationCheckboxGroup.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select.tsx";
import { REVIEW_STATUSES } from "@/shared/types.ts";
import { useFilterParams } from "@/widgets/table/hooks/useFilterParams.ts";

const ALL_VALUE = "__all__";
const RATINGS = ["1", "2", "3", "4", "5"] as const;
const HAS_REPLY_YES = "1";
const HAS_REPLY_NO = "0";

export const ReviewsFilterBar = () => {
  const { t } = useTranslation();
  const { filters, setFilter } = useFilterParams();
  const { locations } = useReviewLocations();

  const locationId = filters.location_id ? Number(filters.location_id) : null;

  return (
    <>
      <FilterSlot
        active={!!filters.status}
        onClear={() => setFilter("status", "")}
      >
        <Select
          value={filters.status ?? ALL_VALUE}
          onValueChange={(val) =>
            setFilter("status", val === ALL_VALUE ? "" : val)
          }
        >
          <SelectTrigger className="h-9 text-sm w-44">
            <SelectValue placeholder={t("reviews.filters.status")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>
              {t("reviews.filters.status")}
            </SelectItem>
            {Object.values(REVIEW_STATUSES).map((status) => (
              <SelectItem key={status} value={status}>
                {t(`reviews.statuses.${status}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterSlot>

      <FilterSlot
        active={!!filters.rating}
        onClear={() => setFilter("rating", "")}
      >
        <Select
          value={filters.rating ?? ALL_VALUE}
          onValueChange={(val) =>
            setFilter("rating", val === ALL_VALUE ? "" : val)
          }
        >
          <SelectTrigger className="h-9 text-sm w-40">
            <SelectValue placeholder={t("reviews.filters.rating")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>
              {t("reviews.filters.rating")}
            </SelectItem>
            {RATINGS.map((rating) => (
              <SelectItem key={rating} value={rating}>
                {rating}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterSlot>

      <FilterSlot
        active={!!filters.has_reply}
        onClear={() => setFilter("has_reply", "")}
      >
        <Select
          value={filters.has_reply ?? ALL_VALUE}
          onValueChange={(val) =>
            setFilter("has_reply", val === ALL_VALUE ? "" : val)
          }
        >
          <SelectTrigger className="h-9 text-sm w-48">
            <SelectValue placeholder={t("reviews.filters.has_reply")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>
              {t("reviews.filters.has_reply")}
            </SelectItem>
            <SelectItem value={HAS_REPLY_YES}>
              {t("reviews.reply.yes")}
            </SelectItem>
            <SelectItem value={HAS_REPLY_NO}>
              {t("reviews.reply.no")}
            </SelectItem>
          </SelectContent>
        </Select>
      </FilterSlot>

      <FilterSlot
        active={!!filters.location_id}
        onClear={() => setFilter("location_id", "")}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {t("reviews.filters.location")}:
          </span>
          <LocationCheckboxGroup
            locations={locations}
            value={locationId}
            onChange={(id) => setFilter("location_id", id ? String(id) : "")}
            clearable
          />
        </div>
      </FilterSlot>
    </>
  );
};
