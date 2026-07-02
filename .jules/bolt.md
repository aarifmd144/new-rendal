# Bolt's Performance Journal ⚡

This journal tracks critical performance learnings, surprising bottlenecks, and codebase-specific optimization patterns.

## Performance Goals
- Minimize API response latency
- Reduce client-side re-renders and redundant network calls
- Optimize database query execution time
- Improve overall system efficiency

## 2025-07-02 - Analytics and Data Flow Optimization
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a major bottleneck as the dataset grows. Offloading calculations like earnings summation to MongoDB aggregation pipelines significantly improves efficiency and reduces memory overhead. Similarly, including core user state (like wishlist) in the initial authentication response prevents "waterfall" network requests on the frontend, leading to a faster perceived load time.

**Action:** Always prefer MongoDB aggregation for server-side calculations and use Mongoose `.lean()` for read-only list views to bypass document hydration.
