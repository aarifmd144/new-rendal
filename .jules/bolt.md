## 2026-06-28 - [In-memory aggregation bottleneck]
**Learning:** The analytics controller was fetching all approved bookings and populating their room data into application memory to perform a sum reduction. This is a significant bottleneck as the booking collection grows.
**Action:** Use MongoDB aggregation pipelines ($lookup, $unwind, $group) to perform calculations on the database server.

## 2026-06-28 - [Redundant Authentication Round-trips]
**Learning:** The frontend was calling `/auth/me` on every Home page load because the initial login/register response lacked the `wishlist` field needed for the UI.
**Action:** Include frequently used session data (like wishlist) in the `sendTokenResponse` to allow immediate frontend state initialization.
