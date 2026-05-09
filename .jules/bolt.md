## 2025-05-14 - Initial Performance Audit
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use aggregation pipelines for server-side calculations like analytics and apply `.lean()` to read-heavy endpoints.
