## 2025-05-14 - [Admin Analytics Optimization]
**Learning:** Fetching large collections into application memory for manual processing (e.g., using `.reduce()` on populated documents) is a major performance bottleneck that scales poorly. Offloading calculations to MongoDB aggregation pipelines ($match, $lookup, $group) significantly improves efficiency.
**Action:** Always prefer aggregation pipelines for server-side calculations and `.lean()` for read-only listings to bypass document hydration.
