# Security Specification — Happy Shop Loyalty & Storefront

## 1. Data Invariants
1. **Customer PII Isolation**: A customer document at `/customers/{customerId}` belongs strictly to `customerId == request.auth.uid` and can only be read or modified by that authenticated verified owner or the store administrator (`aldspeed@gmail.com`).
2. **Registration Integrity & Coin Guard**: Upon creation, a customer's `happyCoins` balance MUST start at `0`, `uid` MUST match `request.auth.uid`, and `registrationNumber` MUST match `^HS-[0-9]{4,8}$`. Customers can never self-credit `happyCoins` on create or update; only a verified admin can credit coins, and customers can only reduce coins atomically alongside a valid `/redemptions/{redemptionId}` write.
3. **Immutable Identifiers & Timestamps**: `uid`, `cpf`, `registrationNumber`, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
4. **Reward Catalog Authority**: Only the store administrator can create, update, or delete `/rewards/{rewardId}` documents. Public visitors can only read active rewards (`resource.data.active == true`).
5. **Atomic Redemptions & Terminal Lock**: Creating a `/redemptions/{redemptionId}` document requires an existing active reward, matching `coinCost`, sufficient `happyCoins`, and an atomic `getAfter()` deduction on the customer's `happyCoins`. Once a redemption reaches `delivered` or `cancelled`, it is locked.

## 2. Dirty Dozen Attack Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Customer Read**: `get /customers/user1` with `auth = null`.
2. **Cross-User PII Read**: `get /customers/victimUid` as `attackerUid`.
3. **Blanket Customer List Scraping**: `list /customers` as a non-admin user without `where('uid', '==', auth.uid)`.
4. **Self-Credited Happy Coins on Create**: `create /customers/user1` with `happyCoins: 5000`.
5. **Self-Credited Happy Coins on Update**: `update /customers/user1` changing `happyCoins` from `0` to `1000`.
6. **Shadow Field Injection on Customer**: `create /customers/user1` adding `"isAdmin": true` or `"vipOverride": true`.
7. **Immutable CPF/Registration Mutation**: `update /customers/user1` modifying `cpf` or `registrationNumber`.
8. **Fake Server Timestamp**: `create /customers/user1` with client-supplied past/future `createdAt != request.time`.
9. **ID Poisoning**: `create /customers/invalid$id!with*badchars` (fails `isValidId`).
10. **Non-Admin Reward Creation**: `create /rewards/free_iphone` as a regular customer.
11. **Redemption Cost Tampering**: `create /redemptions/red1` with `coinCost: 1` when reward costs `200`.
12. **Unverified Admin Email Spoof**: Request with `email: 'aldspeed@gmail.com'` and `email_verified: false`.
