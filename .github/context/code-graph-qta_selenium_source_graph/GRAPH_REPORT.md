# Graph Report - digital-wallet-selenium-tests  (2026-12-09)

## Corpus Check
- Corpus is ~750 words - fits in a single context window. You may not need a graph.

## Summary
- 68 nodes · 144 edges · 8 communities (0 shown, 8 thin omitted)
- Extraction: 76% EXTRACTED · 24% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- LoginPage
- BaseTest.java
- DashboardPage
- WalletTests
- com.qat.wallet:digital-wallet-selenium-tests

## God Nodes (most connected - your core abstractions)
1. `DashboardPage` - 19 edges
2. `LoginPage` - 17 edges
3. `WalletTests` - 10 edges
4. `BaseTest` - 6 edges
5. `com.qat.wallet:digital-wallet-selenium-tests` - 0 edges

## Surprising Connections (you probably didn't know these)
- `WalletTests` --inherits--> `BaseTest`  [EXTRACTED]
  src/test/java/com/qat/wallet/tests/WalletTests.java → src/test/java/com/qat/wallet/base/BaseTest.java

## Import Cycles
- None detected.

## Communities (8 total, 8 thin omitted)

## Knowledge Gaps
- **1 isolated node(s):** `com.qat.wallet:digital-wallet-selenium-tests`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 26 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DashboardPage` connect `DashboardPage` to `LoginPage`, `org.testng.annotations.Test`, `WalletTests`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **What connects `com.qat.wallet:digital-wallet-selenium-tests` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Why does `BaseTest` connect `BaseTest.java` to `LoginPage`, `WalletTests`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Why does `LoginPage` connect `LoginPage` to `DashboardPage`, `org.testng.annotations.Test`, `WalletTests`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._