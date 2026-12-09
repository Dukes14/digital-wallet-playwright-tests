# Selenium to Playwright: Construct Mapping Reference

Complete mapping of Selenium (Java) constructs to Playwright (TypeScript) equivalents.

| Selenium | Playwright |
| --------------------------------------- | ------------------------------------------------------------------------ |
| WebDriver driver = new ChromeDriver() | built-in `page` fixture from Playwright Test |
| driver.get(url) | await page.goto(url) |
| driver.findElement(By.id("x")) | page.locator('#x') or page.getByTestId('x') |
| By.name, By.cssSelector | page.locator('[name="x"]'), page.locator('css') |
| By.xpath | page.locator('xpath=...') only if no better locator |
| By.linkText / partialLinkText | page.getByRole('link', { name }) |
| element.click() | await locator.click() |
| element.sendKeys("t") | await locator.fill('t') (use pressSequentially for key events) |
| element.clear() | await locator.clear() |
| element.getText() | await locator.innerText() or expect(locator).toHaveText() |
| element.getAttribute("a") | await locator.getAttribute('a') |
| element.isDisplayed() | await expect(locator).toBeVisible() |
| element.isEnabled() | await expect(locator).toBeEnabled() |
| Select dropdown selectByVisibleText | await locator.selectOption({ label }) |
| Actions moveToElement | await locator.hover() |
| Actions dragAndDrop | await source.dragTo(target) |
| WebDriverWait + ExpectedConditions | remove; rely on auto-wait or `await expect(locator).toBeVisible()` |
| Thread.sleep(n) | remove; wait for a condition instead |
| driver.switchTo().frame | page.frameLocator('selector') |
| driver.switchTo().alert() | page.on('dialog', d => d.accept()) registered before the action |
| window handles | const [popup] = await Promise.all([page.waitForEvent('popup'), click]) |
| JavascriptExecutor.executeScript | await page.evaluate(() => ...) |
| File upload sendKeys(path) | await locator.setInputFiles(path) |
| TakesScreenshot | await page.screenshot({ path }) or screenshot on failure in config |
| driver.quit() / @AfterMethod | handled by fixtures; remove |
| Cookies, local storage | context.addCookies, page.evaluate for storage |
