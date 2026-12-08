import { Page, expect } from '@playwright/test';
export class DashboardPage {
  constructor(private page: Page) {}
  async expectWelcome(name: string) { await expect(this.page.getByTestId('welcome')).toHaveText(name); }
  async expectBalance(amount: string) { await expect(this.page.getByTestId('balance')).toHaveText(amount); }
  async transfer(to: string, amount: string) {
    await this.page.getByTestId('recipient').fill(to);
    await this.page.getByTestId('amount').fill(amount);
    await this.page.getByTestId('transfer-button').click();
  }
  async expectTransferMessage(text: string | RegExp) { await expect(this.page.getByTestId('transfer-msg')).toHaveText(text); }
  async logout() { await this.page.getByTestId('logout-button').click(); }
  historyRows() { return this.page.getByTestId('history-row'); }
}
