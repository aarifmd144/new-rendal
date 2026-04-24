## 2025-05-15 - [Database Performance & Verification]
**Learning:** For complex read operations like analytics, Mongoose document hydration (`find().populate()`) and in-memory processing (`reduce()`) are major bottlenecks that can be solved with MongoDB aggregation pipelines. Verification of such pipelines in a sandbox without a live database can be effectively achieved using standalone Node.js scripts that simulate the aggregation logic against mocked data structures.
**Action:** Always prefer `.lean()` for read-only GET endpoints and aggregation pipelines for server-side calculations. Use `Promise.all` for independent document counts.

**Learning:** When using `$lookup` in Mongoose aggregation, the `from` field must be the actual collection name (usually pluralized), not the model name.
**Action:** Verify the collection name in the model definition or use Mongoose defaults (e.g., 'Room' -> 'rooms') when writing aggregation pipelines.
