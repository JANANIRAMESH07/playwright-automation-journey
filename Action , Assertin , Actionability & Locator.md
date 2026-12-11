### **ACTION**



**An Action is an operation that we perform on a web application.**



**Think about how you use a website manually.**



**For example, when using Zomato:**

**- You click a button.**

**- You enter your location.**

**- You type a restaurant name.**

**- You select a restaurant.**

**- You click Login.**







### **ASSERTION**



**Now imagine you clicked the Login button.**



**How do you know whether login was successful?**



**You need to verify the result.**



**An Assertion is a statement used to verify whether the actual result matches the expected result.**



**For example:**



**You expect the Zomato homepage title to contain "Zomato".**



**You check whether it actually contains "Zomato".**



**This verification is called an assertion.**



### **ACTIONABILITY** 



**Actionability means checking whether an element is ready for Playwright to perform an action on it.**



**Imagine you are testing a Login button.**



**You want Playwright to click the Login button.**



**But what if:**

**- The button is not visible?**

**- The button is disabled?**

**- Another popup is covering the button?**

**- The button is still moving because of an animation?**

**Can Playwright click it successfully?**



**Not necessarily!**



**Before performing an action, Playwright checks whether the element is in a suitable state.**



**These checks are called Actionability Checks.**



### **What are the actionability checks?**



**For a normal click() action, Playwright checks five things.**



**1. Visible - Is the element visible on the webpage?**



**2. Stable - Is the element staying in the same position and size?**



**3. Receives Events - Is the element not blocked by another element?**



**4. Enabled - Is the element enabled and clickable?**



**5. Editable (when applicable) - For actions such as fill(), can the element accept input?**



### **AUTO - WAITING**



**Auto-waiting means Playwright automatically waits for the required conditions before performing an action.**



**Imagine the Login button takes 3 seconds to appear after opening the website.**



**In traditional automation, you might add a fixed wait:**



await page.waitForTimeout(3000);  ---- syntax used for action to take after 3 sec



**This tells Playwright to wait exactly 3 seconds.**



**But what if the button appears in 1 second?**



**You waste 2 seconds.**



**What if it takes 5 seconds?**



**Your script might fail.**



**Playwright automatically waits for the button to become actionable.**



**You don't need to add a fixed sleep.**





#### **WEB FIRST - ASSERTION**



**A Web-First Assertion is an assertion that automatically checks and retries a condition on a web page until the expected condition becomes true or the specified timeout is reached.**



#### **Action Functions in Playwright**



An Action Function is used to interact with web elements, such as buttons, text boxes, links and dropdowns.



|**ACTION**|**PURPOSE**|
|-|-|
|click()	|Clicks a button or link|
|fill()	Enters text into a textbox|Enters text into a textbox|
|hover()	|Moves the mouse over an element|
|check()|Selects a checkbox|



These are actions because we are interacting with the webpage.





#### **Assertion Functions in Playwright**



An Assertion Function is used to verify whether the actual result matches the expected result.

In Playwright Test, we use expect() from @playwright/test.



|toBeVisible()	<br />|Checks whether an element is visible|
|-|-|
|toBeHidden()	|Checks whether an element is hidden|
|toBeEnabled()	|Checks whether an element is enabled|
|toBeDisabled()	|Checks whether an element is disabled|
|toHaveText()	|Checks the exact text|
|toContainText()	|Checks whether text contains specified content|
|toHaveValue()	|Checks the value of a textbox|
|toBeChecked()|Checks whether a checkbox is selected|
|toHaveTitle()|Checks the webpage title|
|toHaveURL()	|Checks the webpage URL|





#### **LOCATOR**



**A Locator is a way to identify and find an element on a webpage so that Playwright can interact with it or verify it.**



For example, imagine a login page contains:

\- Username textbox

\- Password textbox

\- Login button

Before Playwright can enter a username or click the Login button, it must identify those elements.



We use Locators for this purpose.



#### **Types of Locators in Playwright**



Playwright provides different ways to identify webpage elements.



**1. getByRole()**



Locates elements using their role and accessible name.



Examples:

\- Button

\- Link

\- Textbox

\- Checkbox

\- Heading



**2. getByText()**



Locates an element using the text displayed on the webpage.



**3.getByLabel()**



Locates form elements using their associated label.



4\.**getByPlaceholder()**



Locates an input element using its placeholder text.



5\.**getByTestId()**



Locates an element using its test ID.









