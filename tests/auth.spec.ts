import { expect, test } from "@playwright/test";

test("login page opens", async ({ page }) => {
  await page.goto("/login");

  await expect(page.getByRole("heading", { name: "Sign in to Northstar" })).toBeVisible();
});

test("signup opens the dashboard", async ({ page }) => {
  await page.goto("/signup");

  await page.getByLabel("Full name").fill("Alex Morgan");
  await page.getByLabel("Work email").fill("alex@example.com");
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByLabel("Confirm password").fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Good morning, Alex" })).toBeVisible();
});

test("login shows an error for an incorrect password", async ({ page }) => {
  await page.goto("/login");

  await page.getByLabel("Work email").fill("alex@example.com");
  await page.getByLabel("Password", { exact: true }).fill("wrongpassword");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(
    page.getByText("The email or password you entered is incorrect."),
  ).toBeVisible();
});
