# Bolt's Performance Journal

## 2025-05-15 - MongoDB Indexing and Aggregation Optimizations
**Learning:** MongoDB `$regex` queries with the `i` (case-insensitive) option do not utilize 'text' indexes. While 'text' indexes are useful for `$text` searches, standard case-insensitive regex searches result in collection scans unless a specific collation or regular index is used. Additionally, in-memory reduction of large datasets (like calculating total earnings from all bookings) is a significant bottleneck compared to database-level aggregation.

**Action:** Prefer MongoDB aggregation pipelines for calculations and use `$text` search for location-based searches if performance becomes a bottleneck, or ensure indexes match the query operators being used.
