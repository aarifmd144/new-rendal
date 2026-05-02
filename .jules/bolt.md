## 2025-05-02 - Analytics Aggregation Optimization

**Learning:** Calculating aggregate data (like total earnings) by fetching all documents and reducing in application memory is extremely inefficient. Offloading this to a MongoDB aggregation pipeline using `$match`, `$lookup`, and `$group` significantly reduces CPU usage and memory pressure on the application server.

**Action:** Always prefer MongoDB aggregation pipelines for dashboard metrics and analytics instead of manual in-memory calculations.

## 2025-05-02 - Mongoose .lean() Optimization

**Learning:** Mongoose hydration of documents is a hidden performance killer for read-heavy API endpoints. Using `.lean()` on queries that don't require Mongoose instance methods (like `.save()`) results in 3-5x faster response times and significantly lower memory footprints.

**Action:** Default to using `.lean()` for all GET endpoints that return multiple items or large detail objects.
