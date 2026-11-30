# SauceDemo E-commerce Automation | Playwright & JavaScript

## About the Project

This is a practice automation project that I created while learning Playwright with JavaScript.

In this project, I worked on automating the end-to-end shopping flow of the SauceDemo e-commerce website. My main focus was to understand how automation frameworks are structured and how to write and organize test scripts using the Page Object Model (POM).

I have covered the main user journey, starting from login and product selection to adding products to the cart and completing the checkout process.

## Application Under Test

https://www.saucedemo.com/

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Visual Studio Code

## Features / Test Scenarios Covered

The following functionalities were covered in this project:

1. **Login Page**
   - Verify login with valid credentials.
   - Handle login validation and error scenarios.

2. **Product Page**
   - Verify that products are displayed.
   - Add products to the shopping cart.
   - Verify product selection.

3. **Cart Page**
   - Verify added products in the cart.
   - Check product details and prices.
   - Continue to checkout.

4. **Checkout Information Page**
   - Enter customer details such as first name, last name and postal code.
   - Validate checkout form fields.

5. **Checkout Overview Page**
   - Verify selected products and their prices.
   - Check order summary before placing the order.

6. **Final / Order Complete Page**
   - Complete the checkout process.
   - Verify the order confirmation message: "Thank you for your order!"

## Framework Structure

The project follows a structured approach to keep test scripts, page files, locators and test data separate.

```text
ecommerce-automationFramework/
│
├── .github/
├── e2e/
├── locator/
├── pages/
├── testData/
├── tests/
├── utils/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

### Folder Description

- **e2e:** Contains end-to-end testing related files.
- **locator:** Stores locators for different web pages.
- **pages:** Contains page-related files and reusable page methods.
- **testData:** Stores test data used during test execution.
- **tests:** Contains Playwright test scripts.
- **utils:** Contains reusable utility functions.
- **.github:** Used for GitHub-related configuration.

## How to Run the Project

**1. Clone the repository**

```bash
git clone https://github.com/rahulmohanty46/ecommerce-automationFramework.git
```

**2. Navigate to the project folder**

```bash
cd ecommerce-automationFramework
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browsers**

```bash
npx playwright install
```

**5. Run the automation test cases**

```bash
npx playwright test
```

**6. View the HTML test report**

```bash
npx playwright show-report
```

## What I Learned

While working on this project, I got practical experience with:

- Writing end-to-end test scripts using Playwright and JavaScript.
- Understanding the Page Object Model (POM).
- Creating and using reusable locators and page methods.
- Organizing test scripts and test data.
- Working with different pages of an e-commerce application.
- Using assertions to verify expected application behaviour.
- Executing test cases and viewing HTML reports.

## Project Purpose

This project was created as part of my learning journey in automation testing. It helped me understand how to build and organize a Playwright automation framework and automate an e-commerce user flow.
