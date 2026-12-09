---
id: digital-wallet-roles
type: concept
title: "Digital Wallet User Roles"
summary: "The three user roles defined for the Digital Wallet application."
link: context/wiki-app_context_wiki/wiki/concepts/digital-wallet-roles.md
aliases: ["wallet roles", "user roles"]
source_docs: ["app_context_overview.md"]
related: ["digital-wallet-app-overview", "digital-wallet-business-rules"]
last_updated: 2026-12-08
---
# Digital Wallet User Roles

The Digital Wallet application defines three roles:

| Role | Description |
| --- | --- |
| Customer | End user who owns a wallet, performs top-ups, transfers, payments, and views statements. |
| Support agent | Internal staff who assist customers, handle queries, and may initiate or review refunds. |
| Operations admin | Internal staff with elevated permissions for operational management, compliance, and configuration. |

Role-based access control should be enforced at both the UI (screens) and API layers. See [[digital-wallet-screens-and-apis]] for the surfaces each role may interact with.
