## 2025-04-29 - [Optimization: Aggregation over manual Reduction]
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents in getAnalytics) is a bottleneck; offloading these to MongoDB aggregation pipelines (, , ) significantly improves efficiency by reducing data transfer and memory footprint.
**Action:** Use MongoDB aggregation pipelines for server-side calculations and .lean() for all read-only API endpoints to bypass document hydration.
