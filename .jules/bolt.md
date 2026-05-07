## 2025-05-07 - [Aggregation vs Manual Reduction]
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) for server-side calculations like analytics.

## 2025-05-07 - [Lean Queries for Read-Only Endpoints]
**Learning:** Mongoose document hydration is expensive. Read-only API endpoints benefit significantly from `.lean()` to bypass hydration and return plain objects.
**Action:** Apply `.lean()` to all read-heavy, read-only controller queries.
