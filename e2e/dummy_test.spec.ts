import { test, expect } from "@playwright/test";
import { runUserFlow, assert, AssertionResult } from "@bug0/ai";

test("Signup, create account, and delete account", async ({ page }, testInfo) => {
  await page.goto("https://automationexercise.com/");

  // Run the signup and account creation flow
  await runUserFlow(page, {
    userFlow: "Signup and create a new account",
    steps: `
      - Click on "Signup / Login" link
      - Enter "Utkarsh" into the Name field
      - Enter "utkarshtaaj@gmail.com" into the Email Address field in the Signup form
      - Click on "Signup" button
      - Select "Mr." title
      - Enter "Singh@123" into the Password field
      - Select Date of Birth: Day = 15, Month = 3, Year = 2001
      - Check "Sign up for our newsletter!" checkbox
      - Check "Receive special offers from our partners" checkbox
      - Enter "Utkarsh" into the First name field
      - Enter "Singh" into the Last name field
      - Enter "821" into the Address field
      - Enter "new delhi" into the State field
      - Enter "Delhi" into the City field
      - Enter "110014" into the Zipcode field
      - Enter "7291956652" into the Mobile Number field
      - Click on "Create Account" button
      - Stop right here.
    `,
    website: "https://automationexercise.com/",
  });

  // Verify account is created
  const accountCreated = (await assert(
    page,
    `The page shows a heading or message "Account Created!"`,
    { testInfo }
  )) as AssertionResult;
  expect(accountCreated.assertionPassed, accountCreated.reasoning).toBe(true);

  // Continue after account creation
  await runUserFlow(page, {
    userFlow: "Continue and delete the account",
    steps: `
      - Click on "Continue" link
      - Click on "Delete Account" link
      - Stop right here.
    `,
    website: "https://automationexercise.com/",
  });

  // Verify account is deleted
  const accountDeleted = (await assert(
    page,
    `The page shows a heading or message "Account Deleted!"`,
    { testInfo }
  )) as AssertionResult;
  expect(accountDeleted.assertionPassed, accountDeleted.reasoning).toBe(true);

  // Final continue
  await runUserFlow(page, {
    userFlow: "Finish after account deletion",
    steps: `
      - Click on "Continue" link
      - Stop right here.
    `,
    website: "https://automationexercise.com/",
  });
});
