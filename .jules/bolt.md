## 2025-05-14 - Admin Analytics Optimization
**Learning:** Fetching entire collections into application memory to perform manual reductions (e.g., summing prices) is a significant bottleneck as data grows. MongoDB aggregation pipelines move this computation to the database level, which is much more efficient.
**Action:** Always prefer MongoDB aggregation for summation or complex data processing instead of fetching populated documents and using JavaScript `.reduce()`.

## 2025-05-14 - Parallel Query Execution
**Learning:** Sequential `await` calls for independent database queries (like `countDocuments`) increase API latency linearly.
**Action:** Use `Promise.all` to execute independent database queries concurrently to reduce response time.
