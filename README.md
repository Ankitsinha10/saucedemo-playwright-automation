# SauceDemo E2E Test Automation

> Comprehensive end-to-end test automation framework for SauceDemo e-commerce platform using Playwright, TypeScript, and Page Object Model architecture.

[![Playwright Tests](https://img.shields.io/badge/tests-passing-brightgreen)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)]()
[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)]()

---

## Part A: Test Case Design

I identified the primary flow as: **Login → Add to Cart → Checkout → Complete Order**

This covers the critical purchase journey for an e-commerce site.

| Test Case ID | Type | Scenario | Steps | Expected Result |
|--------------|------|----------|-------|-----------------|
| **TC01** | Positive | Complete purchase journey end-to-end | 1. Navigate to https://www.saucedemo.com<br>2. Login with valid credentials (standard_user/secret_sauce)<br>3. Add "Sauce Labs Backpack" to cart<br>4. Click cart icon<br>5. Click the "Checkout" button<br>6. Enter checkout info (First: John, Last: Doe, Zip: 12345)<br>7. Click "Continue"<br>8. Click "Finish" | User redirected to success page. Message displays: "Thank you for your order". URL contains `/checkout-complete` |
| **TC02** | Positive | Add multiple products to cart | 1. Login with valid credentials<br>2. Add "Sauce Labs Backpack" to cart<br>3. Add "Sauce Labs Bike Light" to cart<br>4. Observe cart badge | Cart badge displays "2". Both products are visible in the cart. |
| **TC03** | Positive | Remove product from cart | 1. Login successfully<br>2. Add 2 different products to the cart<br>3. Click the "Remove" button on one product<br>4. Verify cart updates | Cart badge changes to "1". Removed product no longer in cart. The remaining product is still present. |
| **TC04** | Negative | Login with invalid credentials | 1. Navigate to the login page<br>2. Enter invalid username (e.g., "invalid_user")<br>3. Enter invalid password (e.g., "wrong_pass")<br>4. Click the "Login" button | Error message appears: "Username and password do not match any user in this service". User remains on login page (URL unchanged). |
| **TC05** | Negative | Access inventory page without authentication | 1. Open browser (not logged in)<br>2. Navigate directly to: https://www.saucedemo.com/inventory.html | User redirected to login page with error: "You can only access '/inventory.html' when you are logged in." Cannot access the protected page. |
| **TC06** | Edge | Login with empty credentials | 1. Navigate to the login page<br>2. Leave the username field empty<br>3. Leave password field empty<br>4. Click "Login" button | Validation error displays: "Username is required". Login fails. User stays on the login page. |
| **TC07** | Edge | Session validation after logout | 1. Login successfully<br>2. Add items to cart<br>3. Open menu (☰) and click "Logout"<br>4. Attempt to navigate to: /inventory.html | User cannot access the inventory page. Redirected to login with an error message. Session properly terminated. |
| **TC08** | Positive | Successful logout | 1. Login with valid credentials<br>2. Click hamburger menu (☰)<br>3. Click "Logout" link | User logged out successfully. Redirected to login page. Cannot access protected pages without re-authentication. |

**Coverage Summary:**
- Total: 8 test cases
- Positive scenarios: 5
- Negative scenarios: 2
- Edge cases: 1
---

## Part B: Automated Flows

### Flow 1: Purchase Journey
**File:** tests/purchase-journey.spec.ts

Complete happy path from login to order completion:
- Login with valid credentials
- Add product to cart
- Go through checkout
- Complete order
- Verify success message

I added assertions at each step to make sure the flow progresses correctly (URL checks, cart badge validation, success message).

### Flow 2: Cart Management
**File:** tests/cart-management.spec.ts

Tests adding/removing items and logout:
- Login
- Add 2 products (Backpack and Bike Light)
- Remove one product
- Verify cart count updates
- Logout
- Try to access inventory page (should fail)

This tests cart operations and session management.

### Flow 3: Negative Login
**File:** tests/login.spec.ts

Six test cases covering different invalid login scenarios:
1. Empty fields
2. Missing password
3. Missing username
4. Both wrong
5. Wrong password only
6. Wrong username only

For each test, I verify:
- Error message appears
- User stays on login page (using regex: `/saucedemo\.com\/?$/`)
- User doesn't get to inventory page

I used separate methods (fillUsername, fillPassword, clickLoginButton) instead of just one login() method because it gives me more control for testing different invalid combinations.

---

## Installation
```bash
git clone https://github.com/Ankitsinha10/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
npm install
npx playwright install
```

---

## Running Tests
```bash
# Run all tests
npx playwright test

# Run specific test
npx playwright test tests/purchase-journey.spec.ts

# See browser while testing
npx playwright test --headed

# Debug mode
npx playwright test --debug

# View report
npx playwright show-report
```

---

##  Project Structure
```
saucedemo-playwright-ts-pom/
│
├── .github/workflows/             # CI/CD Pipeline
│   └── playwright.yml             # Automated test execution on every Push/PR
│
├── pages/                         # Page Object Models (Encapsulation)
│   ├── LoginPage.ts               # Login page elements and actions
│   ├── InventoryPage.ts           # Product listing, add/remove from cart
│   ├── CartPage.ts                # Shopping cart page actions
│   └── CheckoutPage.ts            # Checkout flow (info, overview, complete)
│
├── tests/                         # Test Specifications (Execution)
│   ├── login.spec.ts              # Flow 3: Negative login scenarios (6 tests)
│   ├── cart-management.spec.ts    # Flow 2: Cart operations & logout
│   └── purchase-journey.spec.ts   # Flow 1: Happy path purchase
│
├── data/                          # Test Data
│   └── users.json                 # Static user data
│
├── .env                           # Environment Variables (Local only - Git ignored)
├── .gitignore                     # Rules to exclude node_modules, .env, etc.
├── playwright.config.ts           # Playwright global configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # Documentation
```

---

## Page Object Model Architecture

### LoginPage
**Responsibilities:**
- Navigate to the login page
- Perform login with credentials
- Individual field actions (for negative testing)
- Error message validation

**Key Methods:**
- `login(username, password)` - Complete login flow
- `fillUsername(username)` - Fill username only
- `fillPassword(password)` - Fill password only
- `loginButtonClick()` - Click the login button

---

### InventoryPage
**Responsibilities:**
- Add products to cart by ID
- Remove products from cart
- Navigate to cart page
- Logout functionality
- Cart badge management

**Key Methods:**
- `addItemToCart(itemNameId)` - Add product by data-test ID
- `removeItemFromCart(itemNameId)` - Remove product by data-test ID
- `navigateToCart()` - Click cart icon
- `logout()` - Open menu and logout

---

### CartPage
**Responsibilities:**
- View cart contents
- Proceed to checkout
- Remove items from cart
- Verify cart state

**Key Methods:**
- `clickCheckoutButton()` - Proceed to checkout
- `clickRemoveButton` - Remove specific item

---

### CheckoutPage
**Responsibilities:**
- Fill customer information
- Complete checkout process
- Validate success messages
- Handle all checkout steps

**Key Methods:**
- `fillInformationAndContinue(firstName, lastName, postalCode)` - Fill form and continue
- `finishCheckout()` - Complete the order
- `cancelCheckout()` - Cancel checkout process

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| **Test Framework** | Playwright v1.40+ |
| **Language** | TypeScript |
| **Design Pattern** | Page Object Model (POM) |
| **Test Runner** | Playwright Test |
| **Browsers** | Chromium, Firefox, WebKit |
| **CI/CD** | GitHub Actions |

---

## Configuration

Base URL: https://www.saucedemo.com  
Browsers: Chromium (main), Firefox, WebKit  
Timeout: 30 seconds  
Retries: 1  
Workers: 3 (parallel execution)

---

## Assumptions

- Using the demo credentials (standard_user / secret_sauce) that are publicly available on SauceDemo
- Tests need internet connection since it's a live website
- Cart doesn't persist after logout (this is how SauceDemo works - it's session-based)
- Testing primarily on Chromium, but also runs on Firefox and WebKit

---

## Known Limitations

**Cart persistence**: Items don't stay in cart after logout. This is expected behavior on SauceDemo (session-based cart). My Flow 2 test validates this correctly.

**Test data**: Limited to the products available on SauceDemo. I'm using "sauce-labs-backpack" and "sauce-labs-bike-light" which are available on the site.

**Network dependency**: Tests need stable internet since SauceDemo is a live website.

---

## Debugging 

**"If these tests break, what could be wrong?"**

**Most likely - Selector changes** (happens a lot)
If SauceDemo updates their UI, the data-test attributes or CSS classes might change. 
Fix: Open DevTools, inspect the element again, update the selector in the Page Object.

**URL changes**
If they change /inventory.html to something else, my URL assertions would fail.
Fix: Update the regex patterns in my tests.

**Credentials stop working**
If they change the demo credentials.
Fix: Update data/users.json with new credentials.

**Timing issues**
Sometimes things load slower than expected.
Fix: Playwright has auto-waiting built-in, but if needed I can increase the timeout in playwright.config.ts. I avoid using hardcoded waits like page.waitForTimeout(5000).

**Application behavior changes**
If SauceDemo adds new required fields (like phone number in checkout) or changes the flow.
Fix: Add the new fields to CheckoutPage and update the test.

My debugging process:
1. Run with --headed to see what's happening
2. Use --debug mode to step through
3. Check the test report for screenshots
4. Look at the error message carefully
5. Test manually to understand what changed

---

## Demo Video

https://drive.google.com/file/d/1CvIHWqeBzK1ZEyI5J4y_vBeelfIP7bt9/view?usp=drive_link

---


## 👤 Author

**Ankit Kumar Sinha**
- GitHub: [@Ankitsinha10](https://github.com/Ankitsinha10)
- LinkedIn: [@Ankitsinha07](https://linkedin.com/in/ankitsinha07)
- Portfolio: [https://www.ankitkumarsinha.com](https://www.ankitkumarsinha.com)

---

## 📜 License

This project is created for educational and portfolio purposes.

---

## 🙏 Acknowledgments

- SauceDemo for providing a stable demo e-commerce platform
- Playwright team for excellent documentation and tooling

---

**Last Updated:** January 12, 2026  
**Status:** All flows implemented and passing
