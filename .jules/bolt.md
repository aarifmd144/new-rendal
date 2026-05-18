## 2025-05-14 - Admin Analytics Bottleneck
**Learning:** Manual reduction of database results in application memory (e.g., calculating total earnings by iterating over populated documents) becomes a significant bottleneck as the dataset grows. MongoDB aggregation pipelines are much more efficient for these operations.
**Action:** Replace manual iteration with `$lookup` and `$group` aggregation stages in `getAnalytics`. Use `.lean()` for read-only listings to reduce hydration overhead.
