---
id: digital-wallet-screens-and-apis
type: concept
title: "Digital Wallet Screens and APIs"
summary: "All UI screens and REST API endpoints available in the Digital Wallet application."
link: context/wiki-app_context_wiki/wiki/concepts/digital-wallet-screens-and-apis.md
aliases: ["wallet APIs", "wallet screens", "wallet endpoints"]
source_docs: ["app_context_overview.md"]
related: ["digital-wallet-modules", "digital-wallet-business-rules", "digital-wallet-roles"]
last_updated: 2026-12-08
---
# Digital Wallet Screens and APIs

## UI Screens

| Screen | Associated Module |
| --- | --- |
| Top-up | Wallet top-up |
| Transfer | Transfers between wallets |
| Checkout | Payments and checkout |
| Refund | Refunds to wallet |
| Statement | Statements and export |

## REST API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/wallet/topup` | Initiate a wallet top-up (card or bank transfer). Must enforce minimum/maximum limits, 3-D Secure for cards, and idempotency key validation. |
| POST | `/wallet/transfer` | Transfer funds between wallets. Must reject requests where source wallet is SUSPENDED. |
| POST | `/payments` | Initiate a payment / checkout transaction. |
| POST | `/refunds` | Submit a refund request. Must validate the 30-day refund window and return funds to original source. |
| GET | `/statements` | Retrieve transaction history and export statements. |

All POST endpoints that move money must write an audit record per [[digital-wallet-business-rules]].
