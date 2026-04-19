## 2025-05-15 - [Inefficient Analytics Aggregation]
**Learning:** The admin analytics endpoint fetches all approved bookings into memory and populates their room data just to sum up prices. This is an O(n) operation in memory that scales poorly with the number of bookings.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) to perform calculations on the server-side and `Promise.all` to parallelize independent count queries.
