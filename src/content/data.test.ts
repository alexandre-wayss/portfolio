import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  contactInfo,
  dictionary,
  extraProjects,
  projects,
  stackGroups,
  timeline,
} from "./data";

const publicDir = path.resolve(process.cwd(), "public");

describe("portfolio content data", () => {
  it("lists the featured projects in the expected order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "mastersync",
      "brisa",
      "masterstudy",
      "appetit",
      "nutritionistapi",
    ]);
  });

  it("uses valid https links and existing local media files for every project", () => {
    for (const project of projects) {
      expect(project.links.length).toBeGreaterThanOrEqual(2);
      for (const link of project.links) {
        expect(link.href.startsWith("https://")).toBe(true);
      }

      if (!project.platforms.includes("backend")) {
        expect(project.media.length).toBeGreaterThanOrEqual(1);
      }
      expect(project.plate).toMatch(/^#[0-9a-f]{6}$/);
      for (const media of project.media) {
        const assetPath = path.join(publicDir, media.src.replace(/^\//, ""));
        expect(fs.existsSync(assetPath)).toBe(true);
        expect(media.width).toBeGreaterThan(0);
        expect(media.height).toBeGreaterThan(0);
        expect(media.alt.pt.trim().length).toBeGreaterThan(5);
        expect(media.alt.en.trim().length).toBeGreaterThan(5);
        expect(media.caption.pt.trim()).not.toBe("");
        expect(media.caption.en.trim()).not.toBe("");

        if (media.kind === "video") {
          expect(media.src.endsWith(".mp4")).toBe(true);
          expect(media.poster).toBeTruthy();
          expect(fs.existsSync(path.join(publicDir, media.poster!.replace(/^\//, "")))).toBe(true);
        }
      }
    }
  });

  it("has valid stack project references and extra GitHub links", () => {
    const validSlugs = new Set(projects.map((p) => p.slug));
    for (const group of stackGroups) {
      for (const item of group.items) {
        if (item.project) {
          expect(validSlugs.has(item.project)).toBe(true);
        }
      }
    }

    expect(extraProjects.map((e) => e.id)).toEqual([
      "java-exercises",
      "engineering-roadmap",
    ]);
    for (const extra of extraProjects) {
      expect(extra.href.startsWith("https://github.com/")).toBe(true);
    }
  });

  it("includes contact assets (resume PDF and OG image) and both PT/EN dictionaries", () => {
    expect(contactInfo.email).toBe("alexandre.wayss@sou.unijui.edu.br");
    expect(contactInfo.linkedin).toBe(
      "https://www.linkedin.com/in/alexandre-wayss/"
    );
    expect(
      fs.existsSync(path.join(publicDir, contactInfo.resumePdf.replace(/^\//, "")))
    ).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "og-image.png"))).toBe(true);
    expect(timeline.length).toBeGreaterThanOrEqual(4);
    expect(dictionary.pt.hero.statement).toBeTruthy();
    expect(dictionary.en.hero.statement).toBeTruthy();
  });
});
