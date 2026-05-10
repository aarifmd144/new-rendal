## 2024-05-10 - Optimizing Admin Analytics and Read Queries

**Learning:** Fetching large collections into application memory for manual processing (e.g., using `.reduce()` on populated documents) is a major bottleneck as the database grows. Offloading these calculations to MongoDB aggregation pipelines (`$match`, `$lookup`, `$group`) significantly improves performance and reduces network overhead.

**Action:** Always prefer MongoDB aggregation for server-side calculations like analytics. Use Mongoose `.lean()` for read-only API endpoints to bypass document hydration and improve response times. Execute independent database queries concurrently using `Promise.all`.
