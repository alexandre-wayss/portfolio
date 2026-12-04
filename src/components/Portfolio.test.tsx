import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import LegacyWorkspace from "./LegacyWorkspace";
import { phaseFor, sceneFor } from "./Workspace";
import { Providers } from "./Providers";

function renderApp() {
  return render(
    <Providers>
      <LegacyWorkspace />
    </Providers>
  );
}

describe("Wayss.stack portfolio", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "pt-BR";
  });

  it("renders Portuguese by default and switches to English with the PT/EN toggle", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.getByRole("heading", { level: 1, name: "Alexandre Wayss" })).toBeInTheDocument();
    expect(screen.getByText(/Faço apps nativos para macOS e Android/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "en" }));

    expect(screen.getByText(/I build native apps for macOS and Android/)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("button", { name: "en" })).toHaveAttribute("aria-pressed", "true");
  });

  it("indexes every project on the Home card so no visitor has to flip through the stack", () => {
    renderApp();

    const index = screen.getByRole("navigation", { name: "Projetos em destaque" });
    const hrefs = within(index)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs.slice(0, 5)).toEqual([
      "#project-mastersync",
      "#project-brisa",
      "#project-masterstudy",
      "#project-appetit",
      "#project-nutritionistapi",
    ]);
    expect(hrefs).toContain("#also");
  });

  it("renders a card per project with its real screens, a screen switcher and outbound links", async () => {
    const user = userEvent.setup();
    renderApp();

    const projectsRegion = document.getElementById("projetos")!;
    const cards = within(projectsRegion).getAllByRole("article");
    expect(cards).toHaveLength(5);

    const masterSync = within(projectsRegion).getByRole("article", { name: "masterSync" });
    const screens = within(masterSync).getByRole("group", { name: "Telas do masterSync" });
    expect(within(masterSync).getByRole("link", { name: /Código/ })).toHaveAttribute(
      "href",
      "https://github.com/masterCorehub/masterSync"
    );

    const smsThumb = within(screens).getByRole("button", { name: /SMS lidos/ });
    await user.click(smsThumb);
    expect(smsThumb).toHaveAttribute("aria-pressed", "true");
    expect(within(screens).getByRole("img", { name: /SMS do masterSync/ })).toBeInTheDocument();
  });

  it("opens Spotlight with Cmd+K, filters it, and closes with Escape", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.keyboard("{Meta>}k{/Meta}");
    const dialog = screen.getByRole("dialog", { name: "Spotlight" });

    const input = within(dialog).getByRole("combobox");
    expect(input).toHaveFocus();
    await user.type(input, "Brisa");
    expect(within(dialog).getByRole("option", { name: /Brisa/ })).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("offers the desk actions in Spotlight, including the hidden 1987 mode", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("button", { name: "Abrir atalhos" }));
    const dialog = screen.getByRole("dialog", { name: "Spotlight" });
    expect(within(dialog).getByRole("option", { name: /Tocar rádio lo-fi/ })).toBeInTheDocument();
    expect(within(dialog).queryByRole("option", { name: /1987/ })).not.toBeInTheDocument();

    await user.type(within(dialog).getByRole("combobox"), "1987");
    await user.keyboard("{Enter}");
    expect(document.documentElement.dataset.bitmode).toBe("on");
  });

  it("exposes email, resume and profile links on the Contact card", () => {
    renderApp();

    const contact = document.getElementById("contato")!;
    expect(
      within(contact).getByRole("link", { name: "alexandre.wayss@sou.unijui.edu.br" })
    ).toHaveAttribute("href", "mailto:alexandre.wayss@sou.unijui.edu.br");
    expect(within(contact).getByRole("link", { name: /PDF, 1 página/ })).toHaveAttribute("download");
    expect(within(contact).getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/alexandre-wayss/"
    );
  });

  it("menu bar menus open, list every card, and close with Escape", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("button", { name: "Cartão" }));
    const menu = screen.getByRole("menu", { name: "Cartão" });
    expect(within(menu).getAllByRole("menuitemradio")).toHaveLength(9);

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("answers in the terminal and opens the Trash easter egg", async () => {
    const user = userEvent.setup();
    renderApp();

    const input = screen.getByRole("textbox", { name: "Comando do terminal" });
    await user.type(input, "whoami{Enter}");
    expect(screen.getByText(/procurando estágio$/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Lixeira" }));
    const trash = screen.getByRole("dialog", { name: "Lixeira" });
    expect(within(trash).getByText(/sync-do-supabase/)).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("desk light", () => {
  it("maps the hour to a named phase and turns on the night café after 21h", () => {
    expect(phaseFor(3)).toBe("madrugada");
    expect(phaseFor(7)).toBe("amanhecer");
    expect(phaseFor(12)).toBe("dia");
    expect(phaseFor(19)).toBe("entardecer");
    expect(phaseFor(22)).toBe("noite");
    expect(sceneFor("noite", "auto")).toBe("night");
    expect(sceneFor("madrugada", "auto")).toBe("night");
    expect(sceneFor("dia", "auto")).toBe("day");
    expect(sceneFor("madrugada", "day")).toBe("day");
  });
});
