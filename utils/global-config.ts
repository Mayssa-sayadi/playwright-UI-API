//login using UI
import {chromium, expect} from '@playwright/test'
async function globalConfig(){
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto("https://qacart-todo.herokuapp.com/login");
    await page.locator("#email").fill("mayssasayadi@gmail.com");
    await page.locator('[data-testid="password"]').fill("123456789");
    await page.locator('button:has-text("login")').click();
    const welcomeMessage = page.locator('[data-testid="welcome"]');
    await expect(welcomeMessage).toBeVisible();
    await page.context().storageState({
        path:"storageState.json"
    });
    
}
export default globalConfig;