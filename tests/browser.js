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

