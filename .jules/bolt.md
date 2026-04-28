## 2025-05-15 - Optimizing Analytics with Aggregation Pipelines
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) for server-side calculations like analytics.

## 2025-05-15 - Mongoose .lean() for Read-Only API Endpoints
**Learning:** Mongoose documents are heavy because of change tracking and internal state. Using .lean() bypasses hydration and improves performance for read-heavy operations.
**Action:** Use .lean() for read-only API endpoints, but ensure the frontend does not rely on Mongoose virtuals (like .id) if they are not explicitly handled.

## 2025-05-15 - Database Indexing for Frequent Queries
**Learning:** Missing indexes on frequently filtered or joined fields (like location, price, landlord_id) causes full collection scans.
**Action:** Add explicit indexes to schema definitions for fields used in query filters and lookups.
