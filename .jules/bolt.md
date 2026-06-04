## 2025-05-14 - [Analytics Bottleneck]
**Learning:** The 'getAnalytics' function was performing in-memory reduction on a potentially large set of populated documents to calculate earnings. This is a classic bottleneck that scales poorly with data growth.
**Action:** Always prefer MongoDB aggregation pipelines for server-side calculations like sums or averages to minimize network overhead and leverage database optimization.

## 2025-05-14 - [Mongoose Overhead]
**Learning:** Found multiple read-only endpoints fetching lists of documents without '.lean()'. For an Airbnb-style listing app, this adds unnecessary memory pressure during document hydration.
**Action:** Use '.lean()' as the default for all read-only API responses in Mongoose.
