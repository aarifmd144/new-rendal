## 2026-06-27 - Analytics Aggregation Optimization
**Learning:** Manual reduction of populated Mongoose documents in the backend is a major performance bottleneck as the collection grows, potentially leading to OOM errors.
**Action:** Always prefer MongoDB aggregation pipelines for calculating totals/averages across collections, and use Promise.all to parallelize independent count queries.
