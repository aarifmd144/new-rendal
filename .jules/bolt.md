## 2026-06-20 - Analytics Aggregation vs In-Memory Reduction
**Learning:** The analytics dashboard was performing an in-memory reduction on a large set of populated documents. This is a significant bottleneck as the collection grows, causing high memory usage and increased latency due to data transfer and hydration.
**Action:** Always prefer MongoDB aggregation pipelines for summation or complex calculations over fetching and processing documents in application memory. Offloading these tasks to the database is much more efficient.
