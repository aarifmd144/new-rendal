## 2025-05-14 - Controller & Database Performance Sweep
**Learning:** Fetching large collections into application memory for manual processing (e.g., calculating totals via `reduce` on populated documents) is a major bottleneck. Mongoose `.lean()` is essential for read-only endpoints to bypass document hydration, and MongoDB aggregation pipelines should be used for server-side calculations.
**Action:** Use `.lean()` for all list-view queries and offload complex calculations to aggregation pipelines. Ensure critical fields used in `$match`, `$lookup`, and `$group` are indexed.
