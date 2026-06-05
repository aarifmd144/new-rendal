## 2026-06-05 - Analytics Aggregation and Read-only Optimization
**Learning:** Sequential awaits for simple counts and in-memory reduction of populated documents are major bottlenecks in MongoDB-backed applications. MongoDB aggregation pipelines offload the heavy lifting to the database engine.
**Action:** Use `Promise.all` for independent count queries and replace in-memory `.reduce()` with `$group` and `$sum` in aggregation pipelines. Always apply `.lean()` to read-only API endpoints to bypass Mongoose document hydration.
