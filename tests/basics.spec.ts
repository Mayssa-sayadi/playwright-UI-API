import{expect, test} from '@playwright/test'
import { log } from 'console';

test.describe("login test cases",()=>{

test("should have the correct title", async ({page}) => {
    await page.goto("https://qacart-todo.herokuapp.com");
    await expect(page).toHaveTitle("QAcart Todo App - Login page");
});
test("sould have the correct URL", async({page})=>{
    await page.goto("https://qacart-todo.herokuapp.com/login");
    await expect(page).toHaveURL("https://qacart-todo.herokuapp.com/login");
})

test("header should be visible by text", async({page})=>{
   await page.goto("https://qacart-todo.herokuapp.com/login");
   const header = page.locator("text=login to Application");
   await expect(header).toBeVisible()
})
test("header should contain the correct text", async({page})=>{
   await page.goto("https://qacart-todo.herokuapp.com/login");
   const header = page.locator(".header");
   await expect(header).toHaveText("Login to Application")
})
test("should be able to fill the email", async({page})=>{
   await page.goto("https://qacart-todo.herokuapp.com/login");
   const emailField = page.locator("#email");
   await emailField.fill('mayssasayadi@gmail.com');
   await expect(emailField).toHaveValue("mayssasayadi@gmail.com");
})
test("should be able to fill the password", async ({ page }) => {
  await page.goto("https://qacart-todo.herokuapp.com/login");
  const passwordField = page.locator('[data-testid="password"]');
  await passwordField.fill("123456789");
  await expect(passwordField).toHaveValue("123456789");
});
test("should be able to click the submit button", async ({ page }) => {
  await page.goto("https://qacart-todo.herokuapp.com/login");
  await page.locator("#email").fill("mayssasayadi@gmail.com");
  await page.locator('[data-testid="password"]').fill("123456789");
  const submitButton = page.locator('button:has-text("login")');
  submitButton.click();
  await expect(page).toHaveURL("https://qacart-todo.herokuapp.com/todo");

});










})

