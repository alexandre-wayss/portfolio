import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { Providers } from "./Providers";

function renderApp() {
  return render(
    <Providers>
      <HomePage />
    </Providers>
  );
}

describe("Portfolio UI", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "pt-BR";
  });

  it("renders Portuguese content by default and switches to English with PT/EN toggle", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Construo produtos reais/i,
      })
    ).toBeInTheDocument();

    const enButton = screen.getByRole("button", { name: "EN" });
    await user.click(enButton);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Building real products/i,
      })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });

  it("filters featured projects by platform and switches project screen tabs", async () => {
    const user = userEvent.setup();
    renderApp();

    const projectsSection = document.getElementById("projetos");
    expect(projectsSection).not.toBeNull();

    const sectionScope = within(projectsSection!);
    expect(sectionScope.getAllByRole("article")).toHaveLength(4);

    await user.click(sectionScope.getByRole("button", { name: "Android" }));
    expect(sectionScope.getAllByRole("article")).toHaveLength(1);
    expect(sectionScope.getByRole("heading", { name: "masterSync" })).toBeInTheDocument();

    await user.click(sectionScope.getByRole("button", { name: "Todos" }));
    expect(sectionScope.getAllByRole("article")).toHaveLength(4);

    const smsTab = sectionScope.getByRole("tab", { name: "Mensagens SMS" });
    await user.click(smsTab);
    expect(smsTab).toHaveAttribute("aria-selected", "true");
  });

  it("opens and filters the command palette with Cmd+K and exposes contact links", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.keyboard("{Meta>}k{/Meta}");
    const dialog = screen.getByRole("dialog", { name: "Command palette" });
    expect(dialog).toBeInTheDocument();

    const input = within(dialog).getByRole("textbox");
    await user.type(input, "Brisa");
    expect(within(dialog).getByText("Brisa")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const emailLink = screen.getByRole("link", {
      name: /alexandre\.wayss@sou\.unijui\.edu\.br/i,
    });
    expect(emailLink).toHaveAttribute(
      "href",
      "mailto:alexandre.wayss@sou.unijui.edu.br"
    );

    const resumeLinks = screen.getAllByRole("link", { name: /Currículo/i });
    expect(resumeLinks.some((l) => l.hasAttribute("download"))).toBe(true);
  });
});
