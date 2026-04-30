## 2025-05-15 - Optimizing Admin Analytics and Read-only Queries

**Learning:** Fetching large collections into application memory for manual processing (like using `.reduce()` on populated documents) creates significant performance bottlenecks as the database grows. Additionally, sequential `await` calls in controllers increase API latency.

**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) to offload calculations to the database engine. Implement `Promise.all` to execute independent database queries concurrently. Apply `.lean()` to all read-only Mongoose queries to bypass document hydration and improve response speeds.
