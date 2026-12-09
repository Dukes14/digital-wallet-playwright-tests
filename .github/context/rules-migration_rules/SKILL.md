---
name: migration_rules
description: >
  Guides an AI agent through migrating Selenium (Java/TestNG/JUnit) test suites
  to Playwright (TypeScript). Covers core migration principles, construct-level
  mappings, test-runner annotation equivalents, and page-object/config
  conventions. Trigger when asked to convert, translate, or migrate Selenium
  tests or test infrastructure to Playwright. Do NOT trigger for general
  Playwright authoring tasks that have no Selenium source involved.
---

# Migration Rules — Selenium to Playwright

## Overview

This skill covers the complete ruleset for migrating Selenium-based test suites
written in Java with TestNG or JUnit to TypeScript with Playwright Test. It
establishes six non-negotiable core principles that govern every migration
decision, from how behaviour (not syntax) must be preserved to how assertions
must never be dropped. It provides exhaustive side-by-side construct mappings so
that every Selenium API call has a known Playwright equivalent before any code
is written. Test-runner lifecycle annotations, parameterisation patterns, and
tagging strategies are mapped explicitly to avoid structural gaps. Page-object
design rules, configuration placement, and test-data handling are standardised
so that destination code remains consistent across the whole suite. Together the
four reference documents give a complete, ordered decision process for any
migration task.

## Topics Covered

- **Core migration principles**
  - Behaviour-over-syntax conversion mandate
  - Auto-waiting preference over explicit waits and sleeps
  - Locator priority ordering (role → label → text → test-id → CSS → XPath)
  - Fixture and page-object reuse policy
  - Assertion completeness guarantee
  - One-to-one test-method traceability and naming
  - Constructs that must NOT be converted one-to-one
  - Triggers for `TODO-MANUAL` annotations

- **Construct-level API mapping**
  - Driver initialisation and navigation
  - Element location strategies (id, name, CSS, XPath, link text)
  - Interaction methods (click, fill, select, submit)
  - Wait and synchronisation equivalents
  - Window, frame, and alert handling

- **Test-runner mapping**
  - Lifecycle annotations (`@BeforeMethod`, `@AfterClass`, etc.)
  - Assertion and soft-assertion equivalents
  - Parameterised / data-driven test patterns
  - Group tagging and grep-based filtering
  - Retry and listener/reporter configuration

- **Page objects, configuration, and test data**
  - Page-object class structure and constructor contract
  - Locator field declaration conventions
  - Assertion placement rules inside page objects
  - Base URL, timeout, browser, and retry placement in `playwright.config`
  - Environment-variable usage for environment-specific values
  - Test-data file format preservation and referencing strategy

## Reference Files

- `reference/selenium_to_playwright_principles.md` — **Six core principles, source/target language assumptions, one-to-one conversion anti-patterns, and manual-review trigger criteria** — Read when: establishing the migration ruleset or deciding whether a construct needs manual intervention.

- `reference/selenium_to_playwright_construct_mapping.md` — **Complete Selenium (Java) to Playwright (TypeScript) API and locator mapping table** — Read when: translating any specific Selenium method call, locator strategy, or driver interaction to its Playwright equivalent.

- `reference/selenium_to_playwright_test_runner_mapping.md` — **TestNG/JUnit lifecycle annotations, assertions, parameterisation, tags, and reporter mappings to Playwright Test** — Read when: converting test class structure, lifecycle hooks, data providers, or test-runner configuration.

- `reference/selenium_to_playwright_page_objects_config.md` — **Page-object design rules, `playwright.config` placement conventions, and test-data handling guidelines** — Read when: structuring migrated page objects, setting up configuration, or managing test-data files in the destination project.