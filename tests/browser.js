
const { chromium } = require("playwright");
const { expect } = require("@playwright/test");

(async () => {
    let browser;

    try {
        browser = await chromium.launch({
            headless: false
        });

        const context = await browser.newContext();

        const page1 = await context.newPage();
       

        await page1.goto("https://www.zomato.com/");

        await expect(page1).toHaveTitle(/Zomato/);
        console.log("Title matched");

        const hover = page1.getByRole('link', {
            name: "Zomato",
            exact: true
        });

            const page2listener = context.waitForEvent("page");
             await hover.click();
              console.log("Clicked the Zomato");

             const page2 = await page2listener;
               console.log("opened  the Zomato link");
               await page2.pause();
              console.log("New tab URL:", page2.url());
              

       
    }
    catch (error) {
        console.log(error);
    }
    finally {
        console.log("Exit the browser");

        if (browser) {
            await browser.close();
        }
    }
})();
