---
id: digital-wallet-business-rules
type: policy
title: "Digital Wallet Business Rules"
summary: "All monetary limits, idempotency, security, and audit rules governing the Digital Wallet."
link: context/wiki-app_context_wiki/wiki/policies/digital-wallet-business-rules.md
aliases: ["wallet rules", "wallet policies", "wallet constraints"]
source_docs: ["app_context_overview.md"]
related: ["digital-wallet-modules", "digital-wallet-glossary", "digital-wallet-screens-and-apis"]
last_updated: 2026-12-08
---
# Digital Wallet Business Rules

The following business rules govern all money movements and operations within the Digital Wallet application. Values marked as "sample" may change by requirement.

## Top-Up Limits
- **Minimum top-up amount:** 10 (per transaction).
- **Maximum top-up amount:** 5,000 (per transaction; sample, may change).
- **Daily top-up limit per user:** 5,000 (sample, may change).

## Top-Up by Card
- Requires a **valid, unexpired card**.
- Requires **successful 3-D Secure** authentication before the top-up is credited.

## Idempotency
- A top-up request is **idempotent**: the same request ID (`idempotency key`) must not credit the wallet twice. Duplicate requests with the same request ID are rejected or return the original result without re-processing.

## Transfers
- Transfers are **blocked** for wallets in status **SUSPENDED**. Any transfer attempt on a suspended wallet must be rejected.

## Refunds
- Refunds are returned to the **original payment source** (not an alternative destination).
- Refunds must be initiated within the **refund window of 30 days** from the original transaction date.

## Audit
- **All money movements** (top-ups, transfers, payments, refunds) must write an **audit record**. No financial operation may complete without producing an auditable log entry.

## Related Concepts
See [[digital-wallet-glossary]] for definitions of Idempotency key, 3-D Secure, Refund window, Daily limit, and Wallet balance.
