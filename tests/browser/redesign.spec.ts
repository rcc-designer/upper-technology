import { expect, test } from "@playwright/test";
import { content } from "../../src/content";

test("localized navigation keeps the matching detail page and restores focus on Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/services/automation");
  const toggle = page.locator(".menu-toggle");
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(page.locator("#primary-navigation a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.click();
  await page.getByRole("link", { name: "Português", exact: true }).click();
  await expect(page).toHaveURL("/pt/servicos/automacao");
  await expect(page.locator("#primary-navigation")).toBeHidden();
});

test("FAQ and demo remain operable when reduced motion is requested", async ({
  page,
}) => {
  const { faq, work } = content.en;
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const summary = page.locator("summary").filter({ hasText: faq[0].question });
  await summary.press("Enter");
  await expect(page.getByText(faq[0].answer, { exact: true })).toBeVisible();
  await summary.press("Enter");
  await expect(page.getByText(faq[0].answer, { exact: true })).toBeHidden();
  await page.getByRole("button", { name: work.steps[2], exact: true }).click();
  await expect(
    page.getByRole("heading", { name: work.steps[2], exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: work.reset, exact: true }).click();
  await expect(
    page.getByRole("heading", { name: work.steps[0], exact: true }),
  ).toBeVisible();
});

test("the contact form preserves the request kind and focuses its success heading", async ({
  page,
}) => {
  const { form } = content.en;
  await page.goto("/en/contact");
  await page.getByLabel(form.name).fill("Aleksandra Wiśniewska-Kowalczyk");
  await page
    .getByLabel(form.company)
    .fill("Central Florida Property Maintenance and Residential Services");
  await page
    .getByLabel(form.email)
    .fill(
      "aleksandra.wisniewska-kowalczyk@central-florida-property-maintenance.example",
    );
  await page
    .getByLabel(form.message)
    .fill(
      "We need to organize maintenance inquiries from our property websites.",
    );
  await page.locator("input[name=consent]").check();
  await page.route("**/api/audit", async (route) => {
    expect(route.request().postDataJSON()).toMatchObject({
      kind: "contact",
      locale: "en",
      consent: true,
    });
    await route.fulfill({ json: { ok: true } });
  });
  await page.getByRole("button", { name: form.send, exact: true }).click();
  await expect(
    page.getByRole("heading", { name: form.sentTitle, exact: true }),
  ).toBeFocused();
  await page.getByRole("button", { name: form.retry, exact: true }).click();
  await expect(page.getByLabel(form.name)).toBeVisible();
});
