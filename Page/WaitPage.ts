import { Page } from '@playwright/test';

export class BasePage {
    constructor(protected page: Page) { }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }
}

export class BookingsPageWait extends BasePage {
    async waitForPageLoad(): Promise<void> {
        await this.page.locator('#booking-card').last().waitFor();
        console.log("Booking page last element is visible")
    }
}