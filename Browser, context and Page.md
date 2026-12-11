### **1. Browser**



A Browser is the actual browser application that Playwright launches.



For example, Chromium is a browser engine that Playwright uses to open a browser window.





### **2. Browser Context**



A Browser Context is an independent browser session or profile created inside the browser.

\- Each context has its own cookies, local storage and session data.

\- Different contexts are isolated from each other.

\- You can create multiple contexts inside one browser.



Simple example: Imagine Chrome has two separate profiles:

\- Profile 1: Your personal account.

\- Profile 2: Your work account.

Both profiles use the same Chrome application, but their browsing sessions are separate.



### **3. Page**

A Page represents an individual browser tab.

\- Used to open websites.

\- Used to perform actions such as clicking, typing and navigation.

\- One browser context can have multiple pages (tabs).



**Example of creating context and page is in tests/browser.js file**

