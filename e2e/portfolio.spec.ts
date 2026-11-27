import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

test.describe("Portfolio E2E", () => {
  test("renders without errors, loads all images, and avoids horizontal overflow", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page).toHaveTitle(/Alexandre Wayss/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

    // Check zero horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);

    // Ensure all visible images loaded
    const images = page.locator("img");
    const count = await images.count();
    expect(count).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      if (await img.isVisible()) {
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(async () =>
            img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)
          )
          .toBe(true);
      }
    }

    expect(errors).toEqual([]);
  });

  test("toggles PT/EN, filters projects, and switches media tabs", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // Switch to English
    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { level: 1, name: /Building real products/i })
    ).toBeVisible();

    // Switch back to Portuguese
    await page.getByRole("button", { name: "PT", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

    // Filter projects by Web
    const projects = page.locator("#projetos");
    await projects.getByRole("button", { name: "Web", exact: true }).click();
    await expect(projects.locator("article")).toHaveCount(2);

    // Reset filter and switch tab on masterSync
    await projects.getByRole("button", { name: "Todos", exact: true }).click();
    await expect(projects.locator("article")).toHaveCount(4);

    const smsTab = projects.getByRole("tab", { name: "Mensagens SMS" });
    await smsTab.click();
    await expect(smsTab).toHaveAttribute("aria-selected", "true");
  });

  test("command palette on desktop and mobile menu on narrow viewport", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    if (isMobile) {
      const menuBtn = page.getByRole("button", { name: /Abrir menu/i });
      await menuBtn.click();
      await expect(page.locator("#mobile-nav")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.locator("#mobile-nav")).toBeHidden();
    } else {
      await page.getByRole("button", { name: /Atalho rápido/i }).click();
      await expect(
        page.getByRole("dialog", { name: "Command palette" })
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(
        page.getByRole("dialog", { name: "Command palette" })
      ).toBeHidden();
    }
  });

  test("static HTML export includes projects and contact metadata", async () => {
    const outHtmlPath = path.resolve(process.cwd(), "out/index.html");
    if (!fs.existsSync(outHtmlPath)) return;
    const html = fs.readFileSync(outHtmlPath, "utf8");
    expect(html).toContain("masterSync");
    expect(html).toContain("Brisa");
    expect(html).toContain("masterStudy");
    expect(html).toContain("Appetit");
    expect(html).toContain("alexandre.wayss@sou.unijui.edu.br");
    expect(html).toContain("linkedin.com/in/alexandre-wayss/");
  });
});
