import colors from "@/content/technology-colors.json";

export function TechnologyTags({ technologies, label }: { technologies: readonly string[]; label: string }) {
  const toneByTechnology: Readonly<Partial<Record<string, string>>> = colors;

  return (
    <ul className="technology-tags" aria-label={label} role="list">
      {technologies.map((technology) => (
        // Use the same tone across projects, with a neutral pill for new technologies.
        <li key={technology} data-tone={toneByTechnology[technology] ?? "neutral"}>
          {technology}
        </li>
      ))}
    </ul>
  );
}
