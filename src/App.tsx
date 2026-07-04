import { useMemo, useState } from "react";
import {
  emptyLink,
  emptySection,
  generateLlmsTxt,
  makeId,
  type LinkItem,
  type LlmsData,
  type Section,
} from "./lib";

const INITIAL: LlmsData = {
  name: "Acme Studio",
  summary:
    "Independent design and web studio. We help small teams ship fast, accessible marketing sites.",
  details: "Based in Europe, working remotely. Contact: hello@example.com.",
  sections: [
    {
      id: makeId(),
      heading: "Services",
      links: [
        { id: makeId(), title: "Web design", url: "https://example.com/design", note: "brand sites, landing pages" },
        { id: makeId(), title: "SEO", url: "https://example.com/seo", note: "audits and content strategy" },
      ],
    },
    {
      id: makeId(),
      heading: "Key pages",
      links: [{ id: makeId(), title: "About", url: "https://example.com/about", note: "team and work history" }],
    },
  ],
};

function download(text: string, filename = "llms.txt") {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [data, setData] = useState<LlmsData>(INITIAL);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => generateLlmsTxt(data), [data]);

  const patchSection = (id: string, patch: Partial<Section>) =>
    setData((d) => ({ ...d, sections: d.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));

  const patchLink = (sid: string, lid: string, patch: Partial<LinkItem>) =>
    setData((d) => ({
      ...d,
      sections: d.sections.map((s) =>
        s.id === sid ? { ...s, links: s.links.map((l) => (l.id === lid ? { ...l, ...patch } : l)) } : s,
      ),
    }));

  const addSection = () => setData((d) => ({ ...d, sections: [...d.sections, emptySection()] }));
  const removeSection = (id: string) =>
    setData((d) => ({ ...d, sections: d.sections.filter((s) => s.id !== id) }));
  const addLink = (sid: string) =>
    patchSectionLinks(sid, (links) => [...links, emptyLink()]);
  const removeLink = (sid: string, lid: string) =>
    patchSectionLinks(sid, (links) => links.filter((l) => l.id !== lid));

  function patchSectionLinks(sid: string, fn: (links: LinkItem[]) => LinkItem[]) {
    setData((d) => ({
      ...d,
      sections: d.sections.map((s) => (s.id === sid ? { ...s, links: fn(s.links) } : s)),
    }));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="app">
      <div className="masthead">
        <span className="logo" aria-hidden="true">L</span>
        <h1>llms.txt Generator</h1>
      </div>
      <p className="sub">
        Create an <code>llms.txt</code> file, a proposed convention that points AI assistants at
        your most useful pages. Fill in the fields, then copy or download the result and place it
        at your domain root (<code>/llms.txt</code>).
      </p>

      <div className="grid two">
        <section className="card" aria-label="Details">
          <h2>Site details</h2>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" value={data.name} onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))} placeholder="Your site or company name" />
          </div>
          <div className="field">
            <label htmlFor="summary">One-line summary</label>
            <textarea id="summary" value={data.summary} onChange={(e) => setData((d) => ({ ...d, summary: e.target.value }))} placeholder="What you do and who you help." />
          </div>
          <div className="field">
            <label htmlFor="details">Extra detail (optional)</label>
            <textarea id="details" value={data.details} onChange={(e) => setData((d) => ({ ...d, details: e.target.value }))} placeholder="Location, contact, anything else worth stating plainly." />
          </div>

          <h2 style={{ marginTop: 8 }}>Sections</h2>
          {data.sections.map((s) => (
            <div key={s.id} style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 14, marginBottom: 14, background: "var(--bg)" }}>
              <div className="linkrow" style={{ gridTemplateColumns: "1fr auto", marginBottom: 12 }}>
                <input aria-label="Section heading" value={s.heading} onChange={(e) => patchSection(s.id, { heading: e.target.value })} placeholder="Section heading (e.g. Services)" />
                <button className="btn sm" type="button" onClick={() => removeSection(s.id)} aria-label="Remove section">Remove</button>
              </div>
              {s.links.map((l) => (
                <div key={l.id}>
                  <div className="linkrow">
                    <input aria-label="Link title" value={l.title} onChange={(e) => patchLink(s.id, l.id, { title: e.target.value })} placeholder="Link title" />
                    <input aria-label="Link URL" value={l.url} onChange={(e) => patchLink(s.id, l.id, { url: e.target.value })} placeholder="https://…" />
                    <button className="btn sm" type="button" onClick={() => removeLink(s.id, l.id)} aria-label="Remove link">✕</button>
                  </div>
                  <div className="field">
                    <input aria-label="Link note" value={l.note} onChange={(e) => patchLink(s.id, l.id, { note: e.target.value })} placeholder="Short note (optional)" />
                  </div>
                </div>
              ))}
              <button className="btn sm" type="button" onClick={() => addLink(s.id)}>+ Add link</button>
            </div>
          ))}
          <button className="btn" type="button" onClick={addSection}>+ Add section</button>
        </section>

        <section className="card" aria-label="Preview" style={{ position: "sticky", top: 20, alignSelf: "start" }}>
          <div className="row-between" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h2 style={{ margin: 0 }}>llms.txt</h2>
            <div className="row" style={{ flexWrap: "nowrap" }}>
              <button className="btn sm" type="button" onClick={copy} disabled={!output.trim()}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <button className="btn primary sm" type="button" onClick={() => download(output)} disabled={!output.trim()}>
                Download
              </button>
            </div>
          </div>
          <pre className="output" aria-live="polite">{output}</pre>
        </section>
      </div>

      <footer className="footer">
        <code>llms.txt</code> is an emerging proposal, not an official standard. Built with React,
        TypeScript &amp; Vite · <a href="https://fallrep.com">fallrep.com</a>
      </footer>
    </div>
  );
}
