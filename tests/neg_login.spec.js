
const { chromium } = require("playwright");
const { expect } = require("@playwright/test");

(async () => {
    let browser;
    let page;

    try {
        browser = await chromium.launch({
            headless: false
        });

        const context = await browser.newContext();
        page = await context.newPage();

        await page.goto("https://www.saucedemo.com/");

        console.log("Successfully opened the site");

          await expect(page).toHaveURL("https://www.saucedemo.com/");
        console.log("Verified the URL");

        
       await expect(page.getByPlaceholder("Username")).toBeVisible();
      
        await expect(page.getByPlaceholder("Username")).toHaveAttribute("placeholder" , "Username");
        console.log("Verified the Placeholder Username");


          await expect(page.getByPlaceholder("Password")).toHaveAttribute("placeholder" , "Password");
          await expect(page.getByPlaceholder("Password")).toBeVisible();
           console.log("Verified the Placeholder Password");

        await page.getByPlaceholder("Username").fill("standard_user");
        console.log("Successfully entered the username");

        await page.getByPlaceholder("Password").fill("secret_saue");
        console.log("Successfully entered the password");

        await expect(page.getByPlaceholder("Username")).toHaveValue("standard_user");
         await expect(page.getByPlaceholder("Password")).toHaveValue("secret_sauce");

         console.log("Verified the Placeholder Value");


         await expect(page.getByRole("button" , {name : "Login"})).toBeVisible();
          console.log("Verified the Visibility of the button");

          await expect(page.getByRole("button", {name : "Login"})).toBeEnabled();
           console.log("Verified the Clickable features  of the button");

              await page.getByRole("button", {
            name: "Login"
        }).click();

        console.log("Successfully clicked the Login button");

         await expect(page).toHaveURL(/inventory.html/);
            console.log("Test passed");
            page.pause();

    }
    catch (error) {
        console.log("Test cases failed");
        console.log("Error :",error.message);
    }
    finally {
        console.log("Exit the browser");

        if (browser) {
            await browser.close();
        }
    }

})();
