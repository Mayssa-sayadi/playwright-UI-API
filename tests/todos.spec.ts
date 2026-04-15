import { test, expect } from "@playwright/test";

test.describe("to do page test cases ", () => {
  test.use({
    storageState: "storageState.json",
  });
  test.beforeEach(async ({ page }) => {
    await page.goto("https://qacart-todo.herokuapp.com/login");
  });
  test("should be able to mark a todo as completed", async ({ page }) => {
    await page.locator('//button[@aria-label="delete"]').click();
    await page.locator('[data-testid="new-todo"]').fill("learn Playwright");
    await page.locator('[data-testid="submit-newTask"]').click();
    await page.locator('[data-testid="complete-task"]').nth(0).click();
    const todoItem = page.locator('[data-testid="todo-item"]').nth(0);
    await expect(todoItem).toHaveCSS("background-color", "rgb(33, 76, 97)");
  });

  test("welcome text should be displayed", async ({ page }) => {
    const welcomeMessage = page.locator('[data-testid="welcome"]');
    await expect(welcomeMessage).toBeVisible();
  });
});
