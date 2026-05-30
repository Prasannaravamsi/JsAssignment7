import {Page} from "@playwright/test"
export class BookingPage {
  private _bookingRef: string = '';
 
  async captureBookingRef(page: Page): Promise<void> {
    this._bookingRef = (await page.locator('#booking-card')
      .filter({hasText:"Dilli Diwali Mela"}).locator(".booking-ref").innerText()).trim();
  }
 
  get bookingRef(): string {
    if (!this._bookingRef) {
      throw new Error(
        'bookingRef has not been captured yet — call captureBookingRef() first'
      );
    }
    return this._bookingRef;
  }
}