## 2025-05-15 - Offloading Analytics to MongoDB Aggregation
**Learning:** Manual reduction of large datasets in Node.js application memory (e.g., calculating total earnings by fetching all bookings) is a significant performance bottleneck that can lead to high latency and memory exhaustion (OOM) as the database grows.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) to perform calculations on the database server. Combine this with `Promise.all` to execute multiple independent counts or aggregations concurrently to further reduce response time.
