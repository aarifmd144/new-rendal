## 2024-05-20 - Aggregate Earnings and Lean Queries

**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency. Mongoose .lean() is essential for read-only endpoints to bypass document hydration.

**Action:** Use Mongoose .lean() for all read-only API endpoints and MongoDB aggregation ($match, $lookup, $group) for server-side calculations like analytics.
