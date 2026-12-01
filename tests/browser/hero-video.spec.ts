import { expect, test } from "@playwright/test";

test("reduced motion uses the poster until the visitor starts the video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pt");
  const hero = page.locator(".cinematic-hero");
  const video = hero.locator("video");
  await expect(hero.locator("img")).toBeVisible();
  await expect(video).not.toHaveAttribute("src");
  await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
  const play = hero.getByRole("button", { name: "Reproduzir vídeo de fundo" });
  await play.focus();
  await page.keyboard.press("Enter");
  const width = page.viewportSize()?.width ?? 0;
  await expect(video).toHaveAttribute("src", width < 768 ? "/upper-hero-mobile.mp4" : "/upper-hero.mp4");
  const pause = hero.getByRole("button", { name: "Pausar vídeo de fundo" });
  await expect(pause).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(play).toBeFocused();
  await expect(video).toHaveJSProperty("paused", true);
});

test("a failed video leaves the poster and primary action available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/upper-hero*.mp4", route => route.abort());
  await page.goto("/en");
  const hero = page.locator(".cinematic-hero");
  await hero.getByRole("button", { name: "Play background video" }).click();
  await expect(hero.getByRole("button", { name: "Play background video" })).toBeHidden();
  await expect(hero.locator("img")).toBeVisible();
  await expect(hero.getByRole("link", { name: "Free digital audit" })).toBeVisible();
});
