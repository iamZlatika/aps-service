const BASE = "/backoffice/reviews";

export const REVIEWS_API = {
  list: () => BASE,
  reply: (id: number) => `${BASE}/${id}/reply`,
  publish: (id: number) => `${BASE}/${id}/publish`,
  hide: (id: number) => `${BASE}/${id}/hide`,
} as const;
