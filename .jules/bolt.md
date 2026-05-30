## 2025-05-14 - Admin Analytics Bottleneck
**Learning:** Found that `getAnalytics` fetched all approved bookings into memory to sum earnings. As bookings grow, this would lead to high memory usage and latency.
**Action:** Use MongoDB aggregation pipelines for server-side calculations and `Promise.all` for independent count queries.
