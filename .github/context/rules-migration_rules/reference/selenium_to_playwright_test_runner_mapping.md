# Selenium to Playwright: Test Runner Mapping (TestNG/JUnit → Playwright Test)

| TestNG / JUnit | Playwright Test |
| ------------------------------------ | ----------------------------------------- |
| @Test | test('name', async ({ page }) => {}) |
| @BeforeMethod / @BeforeEach | test.beforeEach |
| @AfterMethod / @AfterEach | test.afterEach (or fixtures) |
| @BeforeClass | test.beforeAll |
| @DataProvider / @ParameterizedTest | loop over a data array creating tests |
| groups / tags | tag in title '@smoke' and --grep |
| Assert.assertEquals(a, b) | expect(a).toBe(b) |
| Soft assertions | expect.soft |
| Listeners / retries | playwright.config retries and reporters |

## Notes
- Parameterised tests: iterate over a data array and call `test()` inside the loop.
- Tags: embed tag strings like `'@smoke'` in the test title; use `--grep` flag to filter.
- Soft assertions: use `expect.soft(...)` for non-fatal assertion collection.
