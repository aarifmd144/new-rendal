# Bolt's Performance Journal

## 2025-05-14 - Initial Optimization Goal
**Learning:** Read-only operations in Mongoose can be optimized by skipping document hydration using `.lean()`. Complex analytics can be offloaded to MongoDB aggregation pipelines to avoid fetching large datasets into application memory.
**Action:** Apply `.lean()` to all read-only queries and refactor admin analytics to use aggregation.
