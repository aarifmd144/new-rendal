## 2025-03-24 - [Analytics Optimization]
**Learning:** The `getAnalytics` endpoint followed a performance anti-pattern by loading all approved booking documents and their related room data into application memory for a simple summation. This leads to O(n) memory and network overhead where n is the number of bookings.
**Action:** Replace in-memory data processing for analytics with MongoDB aggregation pipelines ($match, $lookup, $group) to offload calculations to the database server and return only the aggregated result.
