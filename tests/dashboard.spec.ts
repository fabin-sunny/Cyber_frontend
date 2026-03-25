import { test, expect } from '@playwright/test';

test.describe('Cybersecurity Dashboard E2E Tests', () => {

    test('Login and interact with Dashboard functionality', async ({ page }) => {
        // Navigate to local app
        await page.goto('/');

        // 1. Verify Login Page
        await expect(page.locator('h1')).toContainText('CyberSec OS');

        // Take screenshot of Login view
        await page.screenshot({ path: 'test-results/screenshots/01-login-screen.png', fullPage: true });

        // 2. Perform Login action
        await page.fill('input[id="username"]', 'admin-ops-01');
        await page.fill('input[id="password"]', 'secure-passkey!');
        await page.click('button[type="submit"]');

        // Wait for the simulated delay and navigation to /dashboard
        await page.waitForURL('**/dashboard', { timeout: 10000 });

        // 3. Verify Dashboard Loads
        // Wait for the specific text to be visible to ensure dashboard has loaded
        await page.locator('text=Simulation Parameters').waitFor({ state: 'visible', timeout: 15000 });

        // Take screenshot of Initial Dashboard Load
        await page.screenshot({ path: 'test-results/screenshots/02-dashboard-initial.png', fullPage: true });

        // 4. Interact with the Dashboard (Select Sector & Attack Type)
        // Wait for the selects to be visible
        const selects = page.locator('select');
        await selects.first().waitFor();

        if (await selects.count() >= 2) {
            // Select Finance sector
            await selects.nth(0).selectOption({ label: 'Finance' });
            // Select Ransomware attack type
            await selects.nth(1).selectOption({ label: 'Ransomware' });
        }

        await page.waitForTimeout(500); // Allow charts to update

        // Take screenshot after selection
        await page.screenshot({ path: 'test-results/screenshots/03-dashboard-selection.png', fullPage: true });

        // 5. Generate Scenario
        const generateBtn = page.getByRole('button', { name: /Generate Scenario/i });
        if (await generateBtn.isVisible()) {
            await generateBtn.click();
            await page.waitForTimeout(1000); // Allow scenario text to appear

            // Take screenshot of Generated Scenario
            await page.screenshot({ path: 'test-results/screenshots/04-scenario-generated.png', fullPage: true });
        }

        // 6. Test Light/Dark Mode (if available on dashboard page via theme switcher)
        const themeBtn = page.getByRole('button', { name: /Toggle/i });
        if (await themeBtn.isVisible()) {
            await themeBtn.click();
            await page.waitForTimeout(500);

            // Take screenshot of the theme toggle
            await page.screenshot({ path: 'test-results/screenshots/05-dashboard-theme-toggled.png', fullPage: true });
        }
    });

});
