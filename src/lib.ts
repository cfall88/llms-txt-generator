// Pure logic for assembling an llms.txt file from structured input.
// Format follows the community llms.txt proposal: an H1 name, a blockquote
// summary, optional detail, then H2 sections of markdown links.

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  note: string;
}

export interface Section {
  id: string;
  heading: string;
  links: LinkItem[];
}

export interface LlmsData {
  name: string;
  summary: string;
  details: string;
  sections: Section[];
}

export function makeId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}

export function emptyLink(): LinkItem {
  return { id: makeId(), title: "", url: "", note: "" };
}

export function emptySection(): Section {
  return { id: makeId(), heading: "", links: [emptyLink()] };
}

/** Render the structured data to an llms.txt string. */
export function generateLlmsTxt(data: LlmsData): string {
  const out: string[] = [];
  const name = data.name.trim();
  const summary = data.summary.trim();
  const details = data.details.trim();

  out.push(`# ${name || "Your Site"}`);
  if (summary) {
    out.push("");
    out.push(`> ${summary}`);
  }
  if (details) {
    out.push("");
    out.push(details);
  }

  for (const section of data.sections) {
    const links = section.links.filter((l) => l.title.trim() && l.url.trim());
    const heading = section.heading.trim();
    if (!heading && links.length === 0) continue;

    out.push("");
    out.push(`## ${heading || "Section"}`);
    if (links.length) {
      out.push("");
      for (const l of links) {
        const note = l.note.trim() ? `: ${l.note.trim()}` : "";
        out.push(`- [${l.title.trim()}](${l.url.trim()})${note}`);
      }
    }
  }

  return out.join("\n").trim() + "\n";
}
