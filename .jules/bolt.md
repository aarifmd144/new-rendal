# Bolt Performance Journal

## 2026-09-14 - MongoDB Aggregation & Concurrency for Admin Analytics
**Learning:** Fetching large collections into application memory for manual `reduce` operations causes major CPU and RAM overhead, and sequential `await` queries compound response latency.
**Action:** Use Mongoose `aggregate` pipelines for DB-side calculations and `Promise.all` to run independent queries concurrently.
