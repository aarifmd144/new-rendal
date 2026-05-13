# Bolt's Performance Journal

## 2025-05-14 - Optimizing Analytics Logic
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) for server-side calculations and `Promise.all` for concurrent independent queries.
