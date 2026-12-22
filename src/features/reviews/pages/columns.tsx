import {
  AuthorCell,
  LocationCell,
  OrderCell,
  RatingCell,
  ReplyCell,
  ReviewStatusBadge,
} from "@/features/reviews/components/ReviewCells.tsx";
import type { Review } from "@/features/reviews/types.ts";
import { formatDateTime } from "@/shared/lib/utils.ts";
import { type ReviewStatus } from "@/shared/types.ts";
import { type ColumnConfig } from "@/widgets/table/models/types.ts";

const TEXT_PREVIEW_LENGTH = 40;

const truncate = (text: string) =>
  Array.from(text).length > TEXT_PREVIEW_LENGTH
    ? `${Array.from(text).slice(0, TEXT_PREVIEW_LENGTH).join("").trimEnd()}…`
    : text;

export function buildReviewColumns(): ColumnConfig<Review>[] {
  return [
    {
      key: "createdAt",
      field: "createdAt",
      labelKey: "reviews.table.created_at",
      sortable: true,
      sortKey: "created_at",
      renderCell: (value) => formatDateTime(value as string) ?? "—",
    },
    {
      key: "authorName",
      field: "authorName",
      labelKey: "reviews.table.author",
      sortable: false,
      renderCell: (_value, review) => <AuthorCell review={review} />,
    },
    {
      key: "order",
      field: "orderNumber",
      labelKey: "reviews.table.order",
      sortable: false,
      renderCell: (_value, review) => <OrderCell review={review} />,
    },
    {
      key: "rating",
      field: "rating",
      labelKey: "reviews.table.rating",
      sortable: true,
      renderCell: (value) => <RatingCell rating={value as number} />,
    },
    {
      key: "text",
      field: "text",
      labelKey: "reviews.table.text",
      sortable: false,
      renderCell: (value) => <span>{truncate((value as string) ?? "")}</span>,
    },
    {
      key: "locationId",
      field: "locationId",
      labelKey: "reviews.table.location",
      sortable: false,
      renderCell: (value) => (
        <LocationCell locationId={value as number | null} />
      ),
    },
    {
      key: "status",
      field: "status",
      labelKey: "reviews.table.status",
      sortable: false,
      renderCell: (value) => (
        <ReviewStatusBadge status={value as ReviewStatus} />
      ),
    },
    {
      key: "replyText",
      field: "replyText",
      labelKey: "reviews.table.reply",
      sortable: false,
      renderCell: (value) => <ReplyCell replyText={value as string | null} />,
    },
  ];
}
