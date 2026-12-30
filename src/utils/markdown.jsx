import React from 'react';

// Small Markdown renderer for the articles in blogsData.js.
// It builds React elements, so article text is never inserted as raw HTML.

const SYMBOLS = {
  sum: '∑', prod: '∏', in: '∈', notin: '∉', approx: '≈', propto: '∝', times: '×', cdot: '·', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  ll: '≪', gg: '≫', neq: '≠', infty: '∞', rightarrow: '→', to: '→', longrightarrow: '⟶', dots: '…', ldots: '…', cap: '∩', cup: '∪',
  sim: '∼', mid: '|', circ: '°', pm: '±', odot: '⊙', lfloor: '⌊', rfloor: '⌋', partial: '∂', nabla: '∇', int: '∫',
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', theta: 'θ', sigma: 'σ', pi: 'π', lambda: 'λ', mu: 'μ', rho: 'ρ',
  tau: 'τ', phi: 'φ', omega: 'ω', eta: 'η', Theta: 'Θ', Sigma: 'Σ', Delta: 'Δ', Omega: 'Ω', Pi: 'Π'
};
const ACCENTS = { hat: '\u0302', bar: '\u0304', dot: '\u0307', tilde: '\u0303' };
const STYLES = ['text', 'mathbf', 'mathcal', 'mathbb', 'mathrm', 'boldsymbol', 'operatorname'];

export function renderMath(source) {
  let i = 0;
  let key = 0;

  const arg = () => {
    while (source[i] === ' ') i++;
    if (source[i] === '{') {
      i++;
      const inner = sequence('}');
      i++;
      return inner;
    }
    if (source[i] === '\\') return [command()];
    return [source[i++] ?? ''];
  };

  const group = (nodes) => (nodes.length === 1 && typeof nodes[0] === 'string' && nodes[0].length < 3 ? nodes : ['(', ...nodes, ')']);

  const command = () => {
    i++;
    const name = /^[a-zA-Z]+/.exec(source.slice(i))?.[0];
    if (!name) {
      const ch = source[i++] ?? '';
      return /[,;:! ]/.test(ch) ? ' ' : ch === '\\' ? ' ' : ch;
    }
    i += name.length;
    if (name === 'left' || name === 'right') return '';
    if (name === 'frac') {
      const top = arg();
      const bottom = arg();
      return <React.Fragment key={key++}>{group(top)} / {group(bottom)}</React.Fragment>;
    }
    if (name === 'sqrt') return <React.Fragment key={key++}>√{group(arg())}</React.Fragment>;
    if (STYLES.includes(name)) return <React.Fragment key={key++}>{arg()}</React.Fragment>;
    if (ACCENTS[name]) return <React.Fragment key={key++}>{arg()}{ACCENTS[name]}</React.Fragment>;
    return SYMBOLS[name] || name;
  };

  function sequence(end) {
    const out = [];
    let text = '';
    const flush = () => { if (text) out.push(text); text = ''; };
    while (i < source.length && source[i] !== end) {
      const ch = source[i];
      if (ch === '_' || ch === '^') {
        flush();
        i++;
        const Tag = ch === '_' ? 'sub' : 'sup';
        out.push(<Tag key={key++}>{arg()}</Tag>);
      } else if (ch === '\\') {
        const node = command();
        if (typeof node === 'string') text += node;
        else { flush(); out.push(node); }
      } else if (ch === '{') {
        flush();
        out.push(<React.Fragment key={key++}>{arg()}</React.Fragment>);
      } else {
        text += ch;
        i++;
      }
    }
    flush();
    return out;
  }

  return sequence(undefined);
}

// Order matters: code first, then maths. "$500M - $2.5B" is money, so maths may not start or end with a space.
const INLINE = /(`[^`]+`)|\$\$(.+?)\$\$|\$([^\s$](?:[^$]*[^\s$])?)\$(?!\d)|\*\*(.+?)\*\*|\*([^\s*](?:[^*]*[^\s*])?)\*|\[([^\]]+)\]\((https?:[^)\s]+)\)/g;

export function renderInline(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = m.index;
    if (m[1]) out.push(<code key={key} className="font-mono text-[0.9em] bg-surface-card text-ink px-1.5 py-0.5 rounded break-words">{m[1].slice(1, -1)}</code>);
    else if (m[2]) out.push(<span key={key} className="block my-6 overflow-x-auto border-l-2 border-primary-deep pl-5 py-2 text-lg text-ink">{renderMath(m[2].trim())}</span>);
    else if (m[3]) out.push(<span key={key} className="text-ink italic">{renderMath(m[3])}</span>);
    else if (m[4]) out.push(<strong key={key} className="font-semibold text-ink">{renderInline(m[4])}</strong>);
    else if (m[5]) out.push(<em key={key}>{renderInline(m[5])}</em>);
    else out.push(<a key={key} href={m[7]} target="_blank" rel="noopener noreferrer" className="text-primary-deep underline underline-offset-4">{m[6]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const LIST = /^(\s*)([*-]|\d+\.)\s+(.*)$/;
const splitRow = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const plain = (text) => text.replace(/[*`]/g, '').trim();

export function parseMarkdown(content) {
  const lines = content.trim().split('\n');
  const blocks = [];
  const ids = {};
  let i = 0;
  let listOpen = null;

  const headingId = (text) => {
    const base = plain(text).toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
    ids[base] = (ids[base] || 0) + 1;
    return ids[base] > 1 ? `${base}-${ids[base]}` : base;
  };

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i++; continue; }

    const item = LIST.exec(line);
    if (item && t !== '---') {
      const ordered = /\d/.test(item[2]);
      const indent = item[1].length;
      if (indent >= 2 && listOpen) {
        const parent = listOpen.items[listOpen.items.length - 1];
        parent.children.push(item[3]);
      } else if (listOpen && listOpen.ordered === ordered) {
        listOpen.items.push({ text: item[3], children: [] });
      } else {
        listOpen = { type: 'list', ordered, start: ordered ? parseInt(item[2], 10) : undefined, items: [{ text: item[3], children: [] }] };
        blocks.push(listOpen);
      }
      i++;
      continue;
    }
    listOpen = null;

    if (t.startsWith('```')) {
      const body = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) body.push(lines[i++]);
      i++;
      blocks.push({ type: 'code', lang: t.slice(3).trim(), text: body.join('\n') });
      continue;
    }
    if (t.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
      const [head, ...body] = rows.filter((r) => !/^[\s|:-]+$/.test(r)).map(splitRow);
      blocks.push({ type: 'table', head, body });
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(t);
    if (heading) {
      // The first "# " line repeats the article title, which the page already shows.
      if (heading[1].length > 1 || blocks.length) {
        blocks.push({ type: 'heading', level: heading[1].length <= 2 ? 2 : 3, text: heading[2], id: headingId(heading[2]) });
      }
      i++;
      continue;
    }
    if (t.startsWith('>')) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) quote.push(lines[i++].trim().replace(/^>\s?/, ''));
      blocks.push({ type: 'quote', lines: quote.filter(Boolean) });
      continue;
    }
    if (!/^-{3,}$/.test(t)) blocks.push({ type: 'p', text: t });
    i++;
  }
  return blocks;
}

export const headingsOf = (blocks) => blocks.filter((b) => b.type === 'heading' && b.level === 2).map((b) => ({ id: b.id, text: plain(b.text) }));

export function MarkdownBlocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case 'heading':
        return b.level === 2
          ? <h2 key={i} id={b.id} className="mt-14 mb-4 text-2xl sm:text-3xl leading-tight text-ink scroll-mt-28 break-words">{renderInline(b.text)}</h2>
          : <h3 key={i} id={b.id} className="mt-9 mb-3 text-xl text-ink scroll-mt-28 break-words">{renderInline(b.text)}</h3>;
      case 'code':
        return (
          <pre key={i} tabIndex={0} aria-label={b.lang ? `${b.lang} code` : 'Code or diagram'} className="my-7 overflow-x-auto rounded-xl border border-hairline bg-canvas-subtle p-4 sm:p-6 font-mono text-sm leading-relaxed text-ink"><code>{b.text}</code></pre>
        );
      case 'table':
        return (
          <div key={i} tabIndex={0} role="region" aria-label="Table" className="my-7 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-base">
              <thead>
                <tr className="border-b-2 border-primary-deep">
                  {b.head.map((h, c) => <th key={c} scope="col" className="py-3 pr-6 font-semibold text-ink align-bottom">{renderInline(h)}</th>)}
                </tr>
              </thead>
              <tbody>
                {b.body.map((row, r) => (
                  <tr key={r} className="border-b border-hairline">
                    {row.map((c, n) => <td key={n} className="py-3 pr-6 align-top text-body">{renderInline(c)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'quote':
        return (
          <blockquote key={i} className="my-7 border-l-2 border-primary-deep pl-5 text-lg text-ink leading-relaxed">
            {b.lines.map((l, n) => <p key={n} className={n ? 'mt-3' : ''}>{renderInline(l)}</p>)}
          </blockquote>
        );
      case 'list': {
        const Tag = b.ordered ? 'ol' : 'ul';
        return (
          <Tag key={i} start={b.start} className={`my-5 pl-6 space-y-2.5 text-lg text-body leading-relaxed marker:text-primary-deep ${b.ordered ? 'list-decimal' : 'list-disc'}`}>
            {b.items.map((it, n) => (
              <li key={n}>
                {renderInline(it.text)}
                {it.children.length > 0 && (
                  <ul className="mt-2 pl-5 space-y-2 list-disc">
                    {it.children.map((c, m) => <li key={m}>{renderInline(c)}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </Tag>
        );
      }
      default:
        return <p key={i} className="my-5 text-lg text-body leading-[1.7] break-words">{renderInline(b.text)}</p>;
    }
  });
}
