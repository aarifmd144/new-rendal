
## 2026-05-08 - [Admin Analytics Optimization]
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use MongoDB aggregation pipelines for server-side calculations and 'Promise.all' for concurrent database operations.

## 2026-05-08 - [Mongoose Lean Optimization]
**Learning:** Mongoose document hydration adds significant overhead for read-only operations. Using '.lean()' returns plain JS objects, bypassing hydration and reducing CPU/memory usage.
**Action:** Apply '.lean()' to all read-heavy API endpoints that do not require Mongoose document methods.

## 2026-05-08 - [React Memoization]
**Learning:** Generic components like 'Card' used in list views can cause redundant re-renders when parent state (like search filters) changes.
**Action:** Wrap reusable UI components in 'React.memo' to prevent unnecessary re-renders in large lists.
