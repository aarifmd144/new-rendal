## 2025-05-15 - Optimizing Data Processing in Aggregations
**Learning:** Found that the `getAnalytics` controller was fetching all approved bookings and then populating their room details just to sum the prices in memory. This is an anti-pattern for scalability as the number of bookings grows.
**Action:** Always prefer MongoDB aggregation pipelines ($lookup, $group, $sum) for calculating statistics over fetching and processing large collections in application memory.

## 2025-05-15 - Redundant State Synchronization in React
**Learning:** The `Home.jsx` component was re-fetching the user's wishlist via an API call even though the same data was already present in the `AuthContext`. This doubled the initial load network requests for tenants.
**Action:** Before implementing an API call in a component, verify if the required data is already being managed by a global context or higher-level state.
