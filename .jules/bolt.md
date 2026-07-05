## 2026-07-05 - [Analytics Bottleneck]
**Learning:** Manual reduction of populated Mongoose documents for analytics is a significant performance bottleneck. POPULATE triggers separate queries per document if not handled carefully, and processing large arrays in JS memory consumes excessive CPU/RAM.
**Action:** Always prefer MongoDB aggregation pipelines for server-side calculations (sums, averages, counts) and use `.lean()` for read-only list views to bypass document hydration.
