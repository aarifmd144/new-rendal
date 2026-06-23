## 2025-05-15 - Offloading Analytics to MongoDB Aggregation
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents for analytics) is a significant bottleneck. Offloading these calculations to MongoDB aggregation pipelines significantly improves efficiency by reducing network transfer and memory overhead on the application server.
**Action:** Always prefer MongoDB aggregation pipelines ($group, $sum, etc.) over in-memory .reduce() for analytics or summation logic involving multiple documents.
