import { test, expect } from '../src/fixtures/base';
import { users } from '../src/utils/testData';

// Test IDs map to JIRA test cases (WAL-TC-xx) - keep the prefix in the title for traceability.
test.describe('Digital Wallet', () => {
  test('TC01 @smoke valid login shows dashboard and balance', async ({ loginPage, dashboardPage }) => {
    await test.step('Open login page', () => loginPage.open());
    await test.step('Login as alice', () => loginPage.login(users.alice.username, users.alice.password));
    await test.step('Dashboard shows name and balance', async () => {
      await dashboardPage.expectWelcome(users.alice.name);
      await dashboardPage.expectBalance('$1000.00');
    });
  });

  test('TC02 @smoke invalid password shows error', async ({ loginPage, page }) => {
    await loginPage.open();
    await test.step('Login with wrong password', () => loginPage.login('alice', 'wrong'));
    await test.step('Error is displayed and user stays on login', async () => {
      await loginPage.expectError('Invalid username or password');
      await expect(page).toHaveURL(/index\.html/);
    });
  });

  test('TC03 transfer money updates balance', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(users.alice.username, users.alice.password);
    await test.step('Transfer $100 to bob', () => dashboardPage.transfer('bob', '100'));
    await test.step('Success message and reduced balance', async () => {
      await dashboardPage.expectTransferMessage('Transfer successful');
      await dashboardPage.expectBalance('$900.00');
    });
  });

  test('TC04 transfer of negative amount is rejected', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(users.alice.username, users.alice.password);
    await test.step('Try to transfer -50', () => dashboardPage.transfer('bob', '-50'));
    await test.step('Error shown and balance unchanged', async () => {
      await dashboardPage.expectTransferMessage('Amount must be greater than zero');
      await dashboardPage.expectBalance('$1000.00');
    });
  });

  test('TC05 transaction history lists a completed transfer', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(users.bob.username, users.bob.password);
    await dashboardPage.transfer('carol', '25');
    await dashboardPage.expectTransferMessage('Transfer successful');
    await test.step('History has one row for the transfer', async () => {
      await expect(dashboardPage.historyRows()).toHaveCount(1);
      await expect(dashboardPage.historyRows().first()).toContainText('$25.00');
    });
  });
});
