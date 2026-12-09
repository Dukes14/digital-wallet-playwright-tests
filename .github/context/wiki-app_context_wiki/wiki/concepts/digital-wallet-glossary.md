---
id: digital-wallet-glossary
type: concept
title: "Digital Wallet Glossary"
summary: "Definitions of key terms used across the Digital Wallet application."
link: context/wiki-app_context_wiki/wiki/concepts/digital-wallet-glossary.md
aliases: ["wallet terms", "wallet definitions"]
source_docs: ["app_context_overview.md"]
related: ["digital-wallet-business-rules", "digital-wallet-modules", "digital-wallet-screens-and-apis"]
last_updated: 2026-12-08
---
# Digital Wallet Glossary

The following terms are used throughout the Digital Wallet application documentation.

| Term | Definition |
| --- | --- |
| Wallet balance | The current available funds held in a user's digital wallet account. |
| Top-up | The act of adding funds to a wallet, either via payment card or bank transfer. |
| Daily limit | The maximum total amount a user may top up within a single calendar day (currently 5,000; sample value). |
| Idempotency key | A unique request identifier submitted with a top-up (or other mutating) request to ensure the same operation is not processed more than once, even if the request is retried. |
| 3-D Secure | An authentication protocol used during card-based top-ups and payments to verify the cardholder's identity with the issuing bank before funds are moved. |
| Refund window | The maximum period after an original transaction within which a refund may be initiated; currently set to 30 days. |
| SUSPENDED (wallet status) | A wallet status that blocks all outbound transfers. A wallet in SUSPENDED status cannot send funds until the status is lifted. |

For the business rules that use these terms, see [[digital-wallet-business-rules]].
