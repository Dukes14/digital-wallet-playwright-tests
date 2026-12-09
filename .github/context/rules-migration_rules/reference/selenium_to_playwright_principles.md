# Selenium to Playwright Migration: Core Principles

## Source / Target Languages
- Source: Java + TestNG/JUnit (assumed)
- Target: TypeScript + Playwright Test (assumed)
- If different languages, preserve intent and translate syntax accordingly.

## Six Core Migration Principles
1. **Convert behaviour, not syntax**: same steps, same data, same assertions.
2. **Prefer auto-waiting**: use Playwright auto-waiting and web-first assertions over explicit waits and sleeps.
3. **Prefer locators in priority order**: role → label → text → test id → CSS → XPath (last resort).
4. **Reuse destination fixtures and page objects** before creating new ones.
5. **Never drop an assertion**; add one if the source relied on implicit behaviour.
6. **Keep one test per original test method**; keep names traceable.

## What NOT to Convert One-to-One
- Fluent waits with polling → replace with `expect.poll` or web-first assertions.
- Static driver singletons and ThreadLocal drivers → remove entirely.
- Custom retry analysers → use Playwright config `retries`.
- Sleep-based synchronisation → replace with condition-based waits.

## Manual Review Triggers (mark TODO-MANUAL)
- Native OS dialogs
- Robot or AutoIt usage
- Remote grid specifics
- Custom drivers
- Desktop or mobile Appium code
- Heavy reflection
