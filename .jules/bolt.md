## 2025-05-15 - Optimizing Admin Analytics and Read-Only Queries
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency. Mongoose `.lean()` should be used for read-only API endpoints to bypass document hydration.
**Action:** Use MongoDB aggregation ($match, $lookup, $group) for server-side calculations and apply `.lean()` to read-heavy controller queries that don't require Mongoose document methods.
