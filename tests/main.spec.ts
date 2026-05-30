import {test} from "@playwright/test"
import {LoginPage} from "../Page/LoginPage"
import {UserEventsPage} from "../Page/UserEventsPage"
import {BasePage,BookingsPageWait} from "../Page/WaitPage"
import { BookingPage } from "../Page/BookingPage"

test("",async ({page})=>{
const loginPage:LoginPage=new LoginPage(page)
await loginPage.navigate()
await loginPage.login()

const userevent:UserEventsPage=new UserEventsPage(page)
await userevent.navigate()
await userevent.bookFirstEvent()
await userevent.navigateBooking()
const bookpagewait:BasePage=new BookingsPageWait(page)
await bookpagewait.waitForPageLoad()
const bookpage:BookingPage=new BookingPage()
await bookpage.captureBookingRef(page)
console.log(bookpage.bookingRef)
await userevent.cancelBooking()
})