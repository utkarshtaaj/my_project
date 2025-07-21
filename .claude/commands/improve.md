# Playwright Guidelines

## 1. Use **`await expect` if the next line depends on `expect` check to complete**

Use `await` with `expect()` if it's not on the last line. This is to ensure that assertions are properly awaited before the next line executes.

**✅ Do:**

```jsx
await expect(page.getByText('Welcome')).toBeVisible();
// next line can safely depend on this check
```

**🚫 Don’t:**

```jsx
expect(page.getByText('Welcome')).toBeVisible(); // This may not wait for the condition!
// next line might execute before the assertion is checked
```

---

## 2. **Start waiting for API responses before triggering actions or use Promise.all()**

Start listening for the expected network response **before** performing actions like button clicks to avoid race conditions.

**✅ Do:**

```jsx
const [response] = await Promise.all([
  page.waitForResponse("api/submit"),
  page.getByRole('button', { name: 'Submit' }).click(),
]);

expect(response.status()).toBe(200);
// next steps
```

**✅ Do:**

```jsx
const response = page.waitForResponse("api/submit"); // notice no await here, start listening first
await page.getByRole('button', { name: 'Submit' }).click(); // then perform the action
await response; // wait for the response to complete
```

Both of the above approaches are valid and good practice. But the following is a bad practice:

**🚫 Don’t:**

```jsx
await page.getByRole('button', { name: 'Submit' }).click();
await page.waitForResponse("api/submit"); // Too late — response might have already returned
```

---

## 3. **Use `test.slow()` or `test.setTimeout()` for longer tests**

For longer or more complex flows, use `test.slow()` or `test.setTimeout()` to increase timeout without causing unnecessary failures in CI.

```jsx
test('generates invoice after third-party sync', async ({ page }) => {
  test.slow(); // Extends (3x) timeout for this test

  await page.click('button:has-text("Sync with Xero")');
  await expect(page.getByText('Invoice generated')).toBeVisible();
});

```

---

## 4. Include cleanup logic using `afterAll`

Use `afterAll` to clean up any test data created during the test suite. This keeps the environment clean and prevents leftover test artifacts. It also serves as a test for delete functionality.

**✅ Example:**

```jsx
let userId: string;

test('creates a user', async ({ page }) => {});

afterAll(async ({ request }) => {
  if (userId) {
    const res = await request.delete(`/api/users/${userId}`);
    expect(res.ok()).toBeTruthy(); // Optional assertion
  }
});
```

**🔎 Why this matters:**

- Ensures test-created entities are removed after execution
- Keeps test environments clean for future runs
- Helps catch issues in delete endpoints as well

---

## 5. **Use `pressSequentially` for more human-like typing**

Instead of using `fill()`, consider using `pressSequentially()` when simulating text input, especially if you're recording or showcasing tests, it mimics a real user typing, making playback more natural.

**✅ Do:**

```jsx
await page.locator('#email').pressSequentially('test@example.com');
```

**🚫 Don’t:**

```jsx
await page.fill('#email', 'test@example.com'); // Instant fill, less realistic in playback
```

---

## 6. **Avoid using CSS or unstable selectors**

Prefer stable and semantic accessibility based selectors when possible.

- Accessibility roles and names:
    
    ```jsx
    await page.getByRole('button', { name: 'Submit' });
    ```
    
- Data/test attributes:
    
    ```jsx
    await page.getByTestId('submit-button');
    ```
    
- Label or heading relationships:
    
    ```jsx
    await page.getByLabel('Email');
    ```
  Only use CSS selectors when no better option is available and the element cannot be reliably selected otherwise, then communicate it with another teammate before or in PR.
---

## 7. Never use magic timeouts

Timeouts like `await page.waitForTimeout()` are a big reason behind flaky tests. Do not use them unless there is a very good reason behind it. Try to use other hooks like `waitFor()` or `waitForResponse()` to smartly wait for elements to appear / disappear or API calls to complete. In general, avoid `page.waitForTimeout()`.

# Your Task
- Files to review: @$ARGUMENTS.
- Analyze and verify the code against the above best practices.
- Think and rewrite any problematic code snippets you spot that do not follow the above guidelines. If any code is already following best practices, no need to change it.
