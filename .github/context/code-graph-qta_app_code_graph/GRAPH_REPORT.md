# Graph Report - digital-wallet-app  (2026-12-09)

## Corpus Check
- Corpus is ~929 words - fits in a single context window. You may not need a graph.

## Summary
- 68 nodes · 82 edges · 6 communities (2 shown, 4 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.64)
- Token cost: 1,045 input · 2,707 output

## Community Hubs (Navigation)
- dashboard.js
- package.json
- server.js
- auth.js

## God Nodes (most connected - your core abstractions)
1. `scripts` - 3 edges
2. `express` - 3 edges
3. `express@^4.19.2` - 2 edges
4. `history()` - 2 edges
5. `transfer()` - 2 edges
6. `main` - 1 edges
7. `test` - 1 edges
8. `license` - 1 edges
9. `token` - 1 edges
10. `auth` - 1 edges

## Surprising Connections (you probably didn't know these)
- `index.html` --related_to--> `Digital Wallet`  [EXTRACTED]
   →   _Bridges community 1 → community 4_

## Import Cycles
- None detected.

## Communities (6 total, 4 thin omitted)

### Community 2 - "package.json"
Cohesion: 0.18
Nodes (11): dependencies, express@^4.19.2, description, license, main, name, scripts, start (+3 more)

### Community 3 - "server.js"
Cohesion: 0.23
Nodes (6): history(), app, express, path, state, transfer()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `package.json` to `server.js`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `POST /api/test/reset` (e.g. with `User: alice` and `User: bob`) actually correct?**
  _`POST /api/test/reset` has 3 INFERRED edges - model-reasoned connections that need verification._