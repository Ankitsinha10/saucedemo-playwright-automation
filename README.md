# SauceDemo E2E Test Automation

Comprehensive E2E test automation framework for SauceDemo e-commerce platform using Playwright, TypeScript, and Page Object Model architecture.

## Test Coverage

### Automated Flows
1. **Flow 1: Purchase Journey** (Happy Path)
   - Login → Add to Cart → Checkout → Complete Order

2. **Flow 2: Cart Management**
   - Add/Remove Products → Logout → Session Verification

3. **Flow 3: Negative Scenarios**
   - Invalid Login Attempts → Error Validation

## 🛠️ Tech Stack

- **Framework:** Playwright v1.40+
- **Language:** TypeScript
- **Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions 

## 📦 Installation
```bash
# Clone repository
git clone https://github.com/Ankitsinha10/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation

# Install dependencies
npm install

# Install browsers
npx playwright install chromium
```

##  Running Tests

```bash
# Run all tests (headless)
npm playwright test

# Run with UI
npm playwright test --headed

# Run specific test file
npx playwright test tests/login.spec.ts

# View test report
npm run report
```

## 📁 Project Structure
```
├── pages/          # Page Object Models
├── tests/          # Test specifications
├── data/           # Test data files
└── playwright.config.ts
```

## 📝 Test Scenarios

### Flow 3: Negative Login Testing
- Empty credentials validation
- Missing username/password
- Invalid credentials (multiple scenarios)
- Error message verification
- No unauthorized access

## 🔧 Configuration

Tests run on:
- **Base URL:** https://www.saucedemo.com
- **Timeout:** 30 seconds
- **Retries:** 1



## 📌 Assumptions

- Using standard_user credentials for positive tests
- Stable internet connection required


## 👤 Author

Ankit Kumar Sinha
- GitHub: [@Ankitsinha10](https://github.com/Ankitsinha10)

---

**Status:** 🚧 Work in Progress - Flows 1 & 2 under development
