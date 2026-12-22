export const ROLES = {
  MANAGER: "manager",
  HEAD_MANAGER: "head_manager",
  RECEPTIONIST: "receptionist",
  ACCOUNTANT: "accountant",
  SUPPORT: "support",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const USER_STATUSES = {
  ACTIVE: "active",
  BLOCKED: "blocked",
} as const;

export type UserStatus = (typeof USER_STATUSES)[keyof typeof USER_STATUSES];

export const USER_LANGUAGES = {
  UK: "uk",
  RU: "ru",
} as const;

export type UserLanguage = (typeof USER_LANGUAGES)[keyof typeof USER_LANGUAGES];

export const USER_THEMES = {
  DARK: "dark",
  LIGHT: "light",
  SYSTEM: "system",
} as const;

export type UserTheme = (typeof USER_THEMES)[keyof typeof USER_THEMES];

export type SuccessResponse = {
  message: string;
};

export const STATUS_COLORS = {
  Red: "red",
  Fuchsia: "fuchsia",
  Pink: "pink",
  Violet: "violet",
  Blue: "blue",
  Sky: "sky",
  Green: "green",
  Yellow: "yellow",
  Orange: "orange",
  Black: "black",
  Gray: "gray",
} as const;

export type StatusColor = (typeof STATUS_COLORS)[keyof typeof STATUS_COLORS];

export const PAYMENTS = {
  PREPAYMENT: "prepayment",
  PAYMENT: "payment",
  REFUND: "refund",
} as const;

export const PAYMENT_METHODS = {
  CASH: "cash",
  CARD: "card",
} as const;

export const TRANSACTION_STATUSES = {
  COMPLETED: "completed",
  PENDING: "pending",
  REJECTED: "rejected",
} as const;

export type TransactionStatus =
  (typeof TRANSACTION_STATUSES)[keyof typeof TRANSACTION_STATUSES];

export const TRANSACTION_TYPES = {
  INTAKE_ORDER_INCOME: "intake_order_income",
  SERVICE_INCOME: "service_income",
  PRODUCTS_INCOME: "products_income",
  SYSTEM_ORDER_INCOME: "system_order_income",
  MANUAL_ADJUSTMENT: "manual_adjustment",
  WITHDRAWAL_REQUEST: "withdrawal_request",
  REVERSAL: "reversal",
  REFERRAL_INCOME: "referral_income",
} as const;

export type TransactionType =
  (typeof TRANSACTION_TYPES)[keyof typeof TRANSACTION_TYPES];

export type PaymentType = (typeof PAYMENTS)[keyof typeof PAYMENTS];
export type PaymentMethodType =
  (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS];

export const DOCUMENTS_TYPES = [
  "intake_receipt",
  "payment_invoice",
  "closing_receipt",
] as const;
export type DocumentType = (typeof DOCUMENTS_TYPES)[number];

export const SMS_MESSAGE_STATUSES = {
  PENDING: "pending",
  SENT: "sent",
  DELIVERED: "delivered",
  READ: "read",
  REJECTED: "rejected",
  UNDELIVERED: "undelivered",
  EXPIRED: "expired",
  FAILED: "failed",
  UNKNOWN: "unknown",
} as const;

export type SmsMessageStatus =
  (typeof SMS_MESSAGE_STATUSES)[keyof typeof SMS_MESSAGE_STATUSES];

export const SMS_PROVIDERS = {
  TURBOSMS: "turbosms",
  TELEGRAM: "telegram",
  LOG: "log",
} as const;

export type SmsProvider = (typeof SMS_PROVIDERS)[keyof typeof SMS_PROVIDERS];

export const BANK_TRANSACTION_SOURCES = {
  WEBHOOK: "webhook",
  SYNC: "sync",
} as const;

export type BankTransactionSource =
  (typeof BANK_TRANSACTION_SOURCES)[keyof typeof BANK_TRANSACTION_SOURCES];

export const REVIEW_STATUSES = {
  PENDING: "pending",
  PUBLISHED: "published",
  HIDDEN: "hidden",
} as const;

export type ReviewStatus =
  (typeof REVIEW_STATUSES)[keyof typeof REVIEW_STATUSES];

export const REVIEW_AUTHOR_BADGES = {
  REGULAR_CUSTOMER: "regular_customer",
  CUSTOMER: "customer",
  VISITOR: "visitor",
} as const;

export type ReviewAuthorBadge =
  (typeof REVIEW_AUTHOR_BADGES)[keyof typeof REVIEW_AUTHOR_BADGES];

export const WEEK_DAYS = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];
