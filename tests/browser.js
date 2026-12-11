const {chromium} = require("playwright");

(
    async() => {
        let browser;
try{
    

     browser = await chromium.launch(
     {
        headless : false
     } )
     const context  = await browser.newContext();
     const page = await context.newPage();
     await page.goto("https://www.zomato.com/");
     console.log("Successfully opened the website");


}

catch(error)
{
    console.log("Error happens" ,error);

}

finally{
    console.log("Exit the browser");
    if(browser)
    {
        await browser.close();
    }
}
    }
)();


Code Description

This Playwright script is used to launch a Chromium browser, open the Zomato website, and close the browser after execution.

First, we import Chromium from the Playwright package using require("playwright"). Then, we create an Async IIFE (Immediately Invoked Function Expression) so that we can use await to execute asynchronous operations.

We declare a browser variable outside the try block so that it can be accessed inside the finally block.

Inside the try block, we launch Chromium using chromium.launch({ headless: false }). The headless: false option makes the browser visible on the screen.

Next, we create a new browser context using browser.newContext(). A browser context provides an isolated browser session. Then, we create a new browser tab using context.newPage().

Using page.goto("https://www.zomato.com/"), we navigate to the Zomato website. Once navigation completes, a success message is printed in the terminal.

If any error occurs during execution, the catch block handles it and displays the error message.

Finally, the finally block executes whether the script succeeds or encounters an error. It checks whether the browser was launched and closes it using browser.close().

Overall: This script demonstrates browser launching, browser context creation, page navigation, asynchronous execution, error handling, and browser cleanup using Playwright.
