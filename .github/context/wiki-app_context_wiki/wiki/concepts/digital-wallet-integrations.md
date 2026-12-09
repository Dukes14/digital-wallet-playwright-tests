---
id: digital-wallet-integrations
type: concept
title: "Digital Wallet External Integrations"
summary: "The four external systems the Digital Wallet integrates with."
link: context/wiki-app_context_wiki/wiki/concepts/digital-wallet-integrations.md
aliases: ["wallet integrations", "external systems", "third-party integrations"]
source_docs: ["app_context_overview.md"]
related: ["digital-wallet-app-overview", "digital-wallet-business-rules", "digital-wallet-modules"]
last_updated: 2026-12-08
---
# Digital Wallet External Integrations

The Digital Wallet integrates with four external systems:

| Integration | Purpose |
| --- | --- |
| Payment gateway (cards) | Processes card-based top-ups and payments; handles 3-D Secure authentication flows. |
| Bank API (transfers) | Facilitates bank transfer top-ups and outbound transfers between wallets or external accounts. |
| Notification service (email, SMS) | Delivers transactional notifications (e.g., top-up confirmation, transfer alerts, refund status) via email and SMS channels. |
| KYC provider | Performs identity verification during the Onboarding and KYC module flow. |

All integrations must respect the idempotency and audit requirements defined in [[digital-wallet-business-rules]].
