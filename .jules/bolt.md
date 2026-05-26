## 2025-05-15 - Optimizing Analytics with Aggregation Pipelines
**Learning:** The application was performing analytics by fetching large sets of documents and populating related models, then reducing the results in memory. This is a significant bottleneck as data grows. MongoDB aggregation pipelines ($lookup, $group, $sum) are much more efficient as they offload calculations to the database engine and reduce network payload.
**Action:** Always prefer MongoDB aggregation pipelines over in-memory JS processing for multi-collection calculations and summaries.
