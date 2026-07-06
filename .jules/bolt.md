## 2025-05-15 - Optimized Admin Analytics and List Views
**Learning:** Manual in-memory reduction of populated MongoDB documents (e.g., summing prices from joined collections) is a major performance bottleneck that scales poorly. Offloading these calculations to a MongoDB aggregation pipeline significantly reduces network payload and memory overhead.
**Action:** Always prefer MongoDB aggregation pipelines for server-side calculations and use Mongoose `.lean()` for read-only API endpoints to bypass document hydration.
