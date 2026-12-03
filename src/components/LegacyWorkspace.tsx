import { ContactCard, JourneyCard, ToolsTerminal } from "@/components/Cards";
import { CommandPalette } from "@/components/CommandPalette";
import { Desk } from "@/components/Desk";
import { Dialogs } from "@/components/Dialogs";
import { Dock } from "@/components/Dock";
import { MenuBar } from "@/components/MenuBar";
import { ProjectCards } from "@/components/Stack";
import { WorkspaceProvider } from "@/components/Workspace";

export default function LegacyWorkspace() {
  return (
    <WorkspaceProvider>
      <MenuBar />
      <main className="workspace">
        <Desk />
        <div className="stack">
          <ProjectCards />
          <ToolsTerminal />
          <JourneyCard />
          <ContactCard />
        </div>
      </main>
      <Dock />
      <CommandPalette />
      <Dialogs />
    </WorkspaceProvider>
  );
}
