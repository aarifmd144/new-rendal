## 2026-06-02 - Auth Payload and Wishlist Optimization
**Learning:** The initial authentication response and token generation in 'authController.js' did not include the 'wishlist' field, which was only available through a subsequent '/auth/me' call.
**Action:** When optimizing frontend state that depends on user profile data, ensure the backend auth response payload is updated to include necessary fields to avoid redundant follow-up requests.
