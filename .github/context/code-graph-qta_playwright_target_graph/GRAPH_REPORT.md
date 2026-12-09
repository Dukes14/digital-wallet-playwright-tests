# Graph Report - digital-wallet-playwright-tests  (2026-12-09)

## Corpus Check
- Corpus is ~1,087 words - fits in a single context window. You may not need a graph.

## Summary
- 81 nodes · 91 edges · 9 communities (5 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- base.ts
- package.json
- extentReporter.ts
- compilerOptions
- DashboardPage
- scripts

## God Nodes (most connected - your core abstractions)
1. `DashboardPage` - 10 edges
2. `compilerOptions` - 8 edges
3. `@playwright/test` - 7 edges
4. `LoginPage` - 7 edges
5. `scripts` - 5 edges
6. `ExtentReporter` - 5 edges
7. `test` - 4 edges
8. `@playwright/test@^1.65.2` - 2 edges
9. `@types/node@^26.6.11` - 2 edges
10. `@types/node` - 2 edges

## Surprising Connections (you probably didn't know these)
- `test` --calls--> `DashboardPage`  [EXTRACTED]
  src/fixtures/base.ts → src/pages/DashboardPage.ts
- `test` --calls--> `LoginPage`  [EXTRACTED]
  src/fixtures/base.ts → src/pages/LoginPage.ts

## Import Cycles
- None detected.

## Communities (9 total, 4 thin omitted)

### Community 0 - "base.ts"
Cohesion: 0.17
Nodes (5): @playwright/test, Fixtures, test, LoginPage, users

### Community 2 - "package.json"
Cohesion: 0.22
Nodes (10): description, devDependencies, @playwright/test@^1.65.2, @types/node@^26.6.11, typescript@^7.0.2, license, name, version (+2 more)

### Community 3 - "extentReporter.ts"
Cohesion: 0.22
Nodes (3): esc(), ExtentReporter, Row

### Community 4 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, outDir, skipLibCheck, strict, target, types (+1 more)

### Community 6 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, report, test, test:one, typecheck

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@playwright/test` connect `base.ts` to `package.json`, `extentReporter.ts`?**
  _High betweenness centrality (0.249) - this node is a cross-community bridge._
- **Why does `DashboardPage` connect `DashboardPage` to `base.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._