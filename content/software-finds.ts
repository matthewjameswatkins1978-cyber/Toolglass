/// <reference types="vite/client" />
import { reviews as legacyReviews } from './reviews';
import { collectSoftwareFinds } from './collect-software-finds.mjs';

export { checkedDate, reviewSources, type Review } from './reviews';

export const reviews = collectSoftwareFinds(
  legacyReviews,
  import.meta.glob('./software-finds/*.json', { eager: true, import: 'default' }),
);
