// Template cloze (ISOM 5100 final practice): a template paragraph with numbered blanks "{{n}}"
// and **bold** runs. Pure functions shared by the web component and the Markdown export.

// Split one paragraph into tokens: { t: "text" | "bold", v } and { t: "blank", n } (n is 1-based).
export function parseTemplate(paragraph) {
  const out = [];
  const re = /\{\{(\d+)\}\}|\*\*(.+?)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(paragraph))) {
    if (m.index > last) out.push({ t: "text", v: paragraph.slice(last, m.index) });
    if (m[1]) out.push({ t: "blank", n: Number(m[1]) });
    else out.push({ t: "bold", v: m[2] });
    last = re.lastIndex;
  }
  if (last < paragraph.length) out.push({ t: "text", v: paragraph.slice(last) });
  return out;
}

// Paragraph with every blank replaced by a function of (blank, n).
export function fillTemplate(paragraph, blanks, fill) {
  return parseTemplate(paragraph)
    .map((tok) => (tok.t === "blank" ? fill(blanks[tok.n - 1], tok.n) : tok.t === "bold" ? `**${tok.v}**` : tok.v))
    .join("");
}

// How many blanks have something typed in them.
export const filledCount = (fills, total) => Array.from({ length: total }, (_, i) => fills[i]).filter((v) => v && v.trim()).length;
