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
  it("lists the 4 featured projects in the expected order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "mastersync",
      "brisa",
      "masterstudy",
      "appetit",
    ]);
  });

  it("uses valid https links and existing local media files for every project", () => {
    for (const project of projects) {
      expect(project.links.length).toBeGreaterThanOrEqual(2);
      for (const link of project.links) {
        expect(link.href.startsWith("https://")).toBe(true);
      }

      expect(project.media.length).toBeGreaterThanOrEqual(1);
      for (const media of project.media) {
        const assetPath = path.join(publicDir, media.src.replace(/^\//, ""));
        expect(fs.existsSync(assetPath)).toBe(true);
        expect(media.alt.pt.trim().length).toBeGreaterThan(5);
        expect(media.alt.en.trim().length).toBeGreaterThan(5);

        if (media.mobileOverlaySrc) {
          const mobilePath = path.join(
            publicDir,
            media.mobileOverlaySrc.replace(/^\//, "")
          );
          expect(fs.existsSync(mobilePath)).toBe(true);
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
      "https://www.linkedin.com/in/alexandre-wayss-181330266/"
    );
    expect(
      fs.existsSync(path.join(publicDir, contactInfo.resumePdf.replace(/^\//, "")))
    ).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "og-image.png"))).toBe(true);
    expect(timeline.length).toBeGreaterThanOrEqual(4);
    expect(dictionary.pt.hero.titleStart).toBeTruthy();
    expect(dictionary.en.hero.titleStart).toBeTruthy();
  });
});
