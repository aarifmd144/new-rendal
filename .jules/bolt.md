## 2025-05-14 - MongoDB Aggregation for Analytics
**Learning:** Fetching large collections into application memory for manual processing (e.g., using `.reduce()` on populated documents) is a major performance bottleneck. Offloading these calculations to MongoDB via aggregation pipelines (`$lookup`, `$group`) significantly improves efficiency and reduces memory overhead.
**Action:** Always prefer MongoDB aggregation for summation or complex reporting instead of manual in-memory reduction of populated Mongoose documents.
