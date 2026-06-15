## 2026-06-15 - Database Query Optimizations
**Learning:** Offloading complex calculations (like summing earnings from related documents) to MongoDB aggregation pipelines is significantly more efficient than fetching all documents and reducing them in memory. Using `.lean()` on read-only queries provides a measurable reduction in CPU and memory overhead by bypassing Mongoose document hydration.
**Action:** Always prefer aggregation pipelines for analytics and apply `.lean()` to any Mongoose query where the result is immediately returned as JSON without further document-specific operations.
