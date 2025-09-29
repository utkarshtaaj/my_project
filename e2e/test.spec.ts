import { expect, test } from "@playwright/test";
import { BUG0_AI_BASE_URL, BUG0_BASE_URL } from "../utils/const";

test.describe.serial("Test Group Name", () => {
  test("(Test Case ID): Test Case Name", async ({ page }) => {
    await page.goto(BUG0_AI_BASE_URL);
    await expect(page.url()).toBe(BUG0_BASE_URL);
    const qaRunsItself = page.getByText("Bug0 acts as your AI QA Engineer");
    await expect(qaRunsItself).toBeVisible();
  });
});
