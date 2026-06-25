# Bolt's Journal

## 2026-06-25 - Optimize Admin Analytics with Aggregation
**Learning:** Fetching large collections into application memory for manual processing (e.g., using .reduce() on populated documents) is a major performance bottleneck. Offloading these calculations to MongoDB aggregation pipelines significantly improves efficiency and reduces memory overhead.
**Action:** Always prefer MongoDB aggregation pipelines over in-memory logic for server-side calculations like totals or averages.
