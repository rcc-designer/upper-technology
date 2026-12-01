import { expect, test } from "@playwright/test";

test("content reveals only once when entering the viewport", async ({
  page,
}) => {
  await page.goto("/en");
  const target = page.locator(".cta-inner");
  await target.evaluate((element) => {
    const animate = element.animate.bind(element);
    element.animate = (...args) => {
      element.setAttribute("data-test-animation", "played");
      return animate(...args);
    };
  });
  await expect(target).not.toHaveAttribute("data-test-animation");
  await target.scrollIntoViewIfNeeded();
  await expect(target).toHaveAttribute("data-test-animation", "played");
  await expect
    .poll(() => target.evaluate((element) => element.getAnimations().length))
    .toBe(0);

  await target.evaluate((element) =>
    element.removeAttribute("data-test-animation"),
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await target.scrollIntoViewIfNeeded();
  await expect(target).not.toHaveAttribute("data-test-animation");
});

test("reduced motion and keyboard focus keep content stationary", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pt/politica-de-privacidade");
  const section = page.locator(".legal section").last();
  await section.evaluate((element) => {
    const animate = element.animate.bind(element);
    element.animate = (...args) => {
      element.setAttribute("data-test-animation", "played");
      return animate(...args);
    };
  });
  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeInViewport();
  await expect(section).not.toHaveAttribute("data-test-animation");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  const cta = page.locator(".cta-inner");
  const link = cta.getByRole("link");
  await link.focus();
  await expect(link).toBeFocused();
  await expect
    .poll(() => cta.evaluate((element) => element.getAnimations().length))
    .toBe(0);
});
