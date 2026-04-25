## 2025-05-22 - Strategic Aggregation and Lean Queries
**Learning:** In analytics endpoints, fetching large collections into memory to perform calculations (like .reduce() on populated documents) is a major bottleneck. Offloading these to MongoDB via aggregation pipelines ($lookup, $group) significantly reduces latency and memory pressure. Additionally, using .lean() for all read-only API endpoints is a simple but effective way to bypass document hydration costs.
**Action:** Always prefer MongoDB aggregation for server-side calculations and apply .lean() to read-only queries by default, unless Mongoose virtuals or methods are specifically required.

## 2025-05-22 - Indexing for Query Patterns
**Learning:** Strategic indexes on foreign keys (landlord, tenant, room) and filterable fields (isApproved, status, price) are essential for maintaining performance as the database grows.
**Action:** Proactively add indexes to new schemas based on the expected query patterns identified in controllers.
