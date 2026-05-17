## 2025-05-17 - MongoDB Aggregation for Analytics
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) for server-side calculations like analytics.

## 2025-05-17 - Mongoose .lean() for Read-Only Endpoints
**Learning:** Document hydration in Mongoose adds significant overhead for large datasets.
**Action:** Use Mongoose .lean() for read-only API endpoints to bypass document hydration.
