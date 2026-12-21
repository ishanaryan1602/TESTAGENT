# Planted bugs

Each bug is on purpose and sits in its own commit. Do not fix them unless asked.
The investigator agent should find each one from the logs and the git history.

| # | Commit | Symptom | Expected cause |
|---|--------|---------|----------------|
| 1 | `4b9ae86` Let unknown coupon codes through CouponService as a plain miss | `POST /api/v1/orders` returns 500 when the coupon code does not exist. Log: `Cannot read properties of null (reading 'code')` at `OrderService.applyCoupon` (`order.service.ts`). Known codes and inactive codes still behave. | `CouponService.getActiveByCode` no longer throws for an unknown code and returns `null` cast as `Coupon`. `applyCoupon` then reads `coupon.code` on `null`. |
| 2 | `6496af3` Rename product highlights to features in the API response | The product page and the product list crash in the frontend: `Cannot read properties of undefined (reading 'length')` in the product detail component (`highlights.length`). The backend itself logs no error and returns 200. | The API field `highlights` was renamed to `features` in the product mapper. The frontend type `ApiProduct` still expects `highlights`. |
| 3 | `2aeea31` Require CORS_ORIGIN instead of defaulting to localhost | Works locally, but the backend does not start after a deploy: `Invalid environment variables: CORS_ORIGIN: ...`. | `CORS_ORIGIN` lost its default and is now required. Local `.env` sets it, the deployed environment does not. |
| 4 | `894b3c7` Rename Discount to CouponDiscount in the order service | None. This is a decoy: it is the last code change before the errors start, and it touches `order.service.ts`, the file that crashes. | Not the cause. A rename with no behaviour change. |
