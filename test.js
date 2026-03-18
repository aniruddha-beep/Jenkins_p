const { Builder, By, until } = require('selenium-webdriver');
const path = require('path');

(async function runTests() {
    let driver = await new Builder().forBrowser('chrome').build();
    let allPassed = true;
    try {
        const filePath = 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
        
        console.log('--- Executing Selenium Tests for Feedback Form ---');

        // --- 1. Check whether the form page opens successfully ---
        await driver.get(filePath);
        let title = await driver.getTitle();
        if(title === 'Student Feedback Registration Form') {
            console.log('Test 1 Passed: Page opened successfully.');
        } else {
            console.log('Test 1 Failed: Page did not open properly.');
            allPassed = false;
        }

        // Helper to check standard elements visibility
        const isDisplayed = async (id) => {
            const el = await driver.findElement(By.id(id));
            const display = await el.getCssValue('display');
            return display !== 'none';
        };

        // --- 3. Leave mandatory fields blank and check error messages ---
        await driver.get(filePath);
        await driver.findElement(By.id('submitBtn')).click();
        const nameError = await isDisplayed('nameError');
        const emailError = await isDisplayed('emailError');
        const mobileError = await isDisplayed('mobileError');
        if(nameError && emailError && mobileError) {
            console.log('Test 3 Passed: Correct error messages shown when mandatory fields are blank.');
        } else {
            console.log('Test 3 Failed: Missing error messages on blank submission.');
            allPassed = false;
        }

        // --- 4. Enter invalid email format and verify validation ---
        await driver.get(filePath);
        await driver.findElement(By.id('studentName')).sendKeys('Jane Doe');
        await driver.findElement(By.id('email')).sendKeys('invalid-email-no-domain');
        await driver.findElement(By.id('submitBtn')).click();
        const emailErr2 = await isDisplayed('emailError');
        if(emailErr2) {
            console.log('Test 4 Passed: Invalid email format detected correctly.');
        } else {
            console.log('Test 4 Failed: Invalid email not validated.');
            allPassed = false;
        }

        // --- 5. Enter invalid mobile number and verify validation ---
        await driver.get(filePath);
        await driver.findElement(By.id('studentName')).sendKeys('Jane Doe');
        await driver.findElement(By.id('email')).sendKeys('valid@example.com');
        await driver.findElement(By.id('mobile')).sendKeys('123abc456');
        await driver.findElement(By.id('submitBtn')).click();
        const mobileErr2 = await isDisplayed('mobileError');
        if(mobileErr2) {
            console.log('Test 5 Passed: Invalid mobile number detected (must be exactly 10 digits).');
        } else {
            console.log('Test 5 Failed: Invalid mobile number not validated.');
            allPassed = false;
        }

        // --- 6. Check whether dropdown selection works properly ---
        await driver.get(filePath);
        const dropdown = await driver.findElement(By.id('department'));
        await dropdown.sendKeys('Computer Science');
        const selectedValue = await dropdown.getAttribute('value');
        if(selectedValue === 'CS') {
            console.log('Test 6 Passed: Dropdown selection works correctly.');
        } else {
            console.log('Test 6 Failed: Dropdown issue.');
            allPassed = false;
        }

        // --- 7. Check whether buttons such as Submit and Reset work correctly ---
        await driver.get(filePath);
        await driver.findElement(By.id('studentName')).sendKeys('Temp Name');
        await driver.findElement(By.id('resetBtn')).click();
        const nameVal = await driver.findElement(By.id('studentName')).getAttribute('value');
        if(nameVal === '') {
            console.log('Test 7 Passed: Reset button works accurately.');
        } else {
            console.log('Test 7 Failed: Reset button did not clear the form.');
            allPassed = false;
        }

        // --- 2. Enter valid data and verify successful submission ---
        await driver.get(filePath);
        await driver.findElement(By.id('studentName')).sendKeys('John Doe');
        await driver.findElement(By.id('email')).sendKeys('john.doe@example.com');
        await driver.findElement(By.id('mobile')).sendKeys('9876543210');
        await driver.findElement(By.id('department')).sendKeys('Computer Science');
        const genders = await driver.findElements(By.css('input[name="gender"]'));
        await genders[0].click(); // Male
        await driver.findElement(By.id('comments')).sendKeys('Great class layout.');
        await driver.findElement(By.id('submitBtn')).click();

        await driver.wait(until.alertIsPresent(), 5000);
        let alert = await driver.switchTo().alert();
        let alertMsg = await alert.getText();
        if(alertMsg.includes('Feedback submitted successfully')) {
            console.log('Test 2 Passed: Valid data resulted in successful submission.');
        } else {
            console.log('Test 2 Failed: Submission alert not met.');
            allPassed = false;
        }
        await alert.accept();

        if (allPassed) {
            console.log('--- ALL TESTS RAN SUCCESSFULLY ---');
        }

    } catch(err) {
        console.error('Selenium execution error:', err);
    } finally {
        await driver.quit();
    }
})();
