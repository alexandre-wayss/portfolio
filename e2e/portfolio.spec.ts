import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { projects } from "../src/content/data";

test.describe("Caderno", () => {
  test("shows the real covers and the full stack under each project", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/Alexandre Wayss/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

    for (const project of projects) {
      const card = page.getByRole("article", { name: project.name, exact: true });
      await expect(card.getByRole("link", { name: project.name, exact: true })).toHaveAttribute("href", `/projetos/${project.slug}`);
      const tags = card.getByRole("list", { name: `Tecnologias · ${project.name}` });
      await expect(tags.getByRole("listitem")).toHaveText(project.tech);
      await expect(tags.getByRole("listitem").first()).toHaveCSS("border-radius", "999px");

      for (const image of await card.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
      }
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
      await page.evaluate(() => document.documentElement.clientWidth)
    );
    expect(errors).toEqual([]);
  });

  test("keeps language and theme going from a cover to the project and back", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Mudar para inglês" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.getByRole("button", { name: "Switch to Late Night" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "late");

    const card = page.getByRole("article", { name: "masterSync", exact: true });
    await card.getByRole("link", { name: "masterSync", exact: true }).click();
    await expect(page).toHaveURL(/\/projetos\/mastersync\/?$/);
    await expect(page).toHaveTitle(/masterSync · Alexandre Wayss/);
    await expect(page.getByRole("heading", { name: "How it works" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "late");

    const tabs = page.getByRole("tablist");
    const firstTab = tabs.getByRole("tab").first();
    await firstTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.getByRole("tab").nth(1)).toHaveAttribute("aria-selected", "true");

    await page.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/\/#projetos$/);
    await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeInViewport();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "late");
  });

  test("opens shortcuts from the toolbar or keyboard and finds the stack and projects", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Buscar atalhos" }).click();
    const dialog = page.getByRole("dialog", { name: "Ir para" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("searchbox")).toBeFocused();
    await dialog.getByRole("searchbox").fill("formacao");
    await page.keyboard.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#formacao$/);
    await expect(page.getByRole("heading", { name: "Formação" })).toBeInViewport();

    await page.keyboard.press("Control+k");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("searchbox").fill("Brisa");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/projetos\/brisa\/?$/);
    await expect(page.getByRole("heading", { name: "Brisa", level: 1 })).toBeVisible();
  });

  test("exports the home and each project as HTML with its technologies", () => {
    const out = path.resolve(process.cwd(), "out");
    const home = fs.readFileSync(path.join(out, "index.html"), "utf8");
    expect(home).toContain("alexandre.wayss@sou.unijui.edu.br");
    expect(home).toContain("linkedin.com/in/alexandre-wayss/");
    for (const project of projects) {
      const detail = fs.readFileSync(path.join(out, "projetos", `${project.slug}.html`), "utf8");
      expect(home).toContain(project.name);
      expect(detail).toContain(`<h1>${project.name}</h1>`);
      expect(detail).toContain(project.tech[0]);
    }
  });
});
