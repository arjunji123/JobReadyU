// Shared by the topic validator and the interview validator: checks a list of content blocks.
const TONES = ['violet', 'cyan', 'pink', 'amber', 'green', 'red', 'gray'];
const CALLOUT = ['tip', 'warn', 'info', 'interview', 'mistake', 'remember'];
const DIAG = ['flow', 'seq', 'layers', 'tree', 'cells', 'graph'];

export function checkBlocks(bl, at, err, warn) {
let run = 0;
bl.forEach((b, i) => {
    const w = `${at} block#${i}(${b.t})`;
    run = b.t === 'p' ? run + 1 : 0; if (run === 3) warn(`${w} 3+ consecutive paragraphs`);
    switch (b.t) {
      case 'h': case 'h3': case 'p': if (!b.text) err(`${w} text`); break;
      case 'list': case 'keypoints': if (!Array.isArray(b.items) || !b.items.length) err(`${w} items`); break;
      case 'callout': if (!CALLOUT.includes(b.kind)) err(`${w} kind=${b.kind}`); if (!b.text) err(`${w} text`); break;
      case 'hand': case 'analogy': if (!b.text) err(`${w} text`); break;
      case 'code': if (!b.code || !b.lang) err(`${w} code/lang`);
        (b.notes || []).forEach((n) => { if (!(n.line >= 1 && n.line <= b.code.split('\n').length) || !n.text) err(`${w} bad note line ${n.line}`); else if (!b.code.split('\n')[n.line - 1].trim()) warn(`${w} note on blank line ${n.line}`); }); break;
      case 'codetabs': if (!b.tabs?.length || b.tabs.some((x) => !x.label || !x.code || !x.lang)) err(`${w} tabs`); break;
      case 'compare': if (!b.left || !b.right) err(`${w} left/right`); break;
      case 'table': if (!b.head?.length || !b.rows?.length || b.rows.some((r) => r.length !== b.head.length)) err(`${w} head/rows mismatch`); break;
      case 'steps': if (!b.items?.every((x) => x.title && x.text)) err(`${w} items`); break;
      case 'cards': if (!b.items?.every((x) => x.title && x.text)) err(`${w} items`); break;
      case 'qa': if (!b.items?.every((x) => x.q && x.a)) err(`${w} items`); break;
      case 'quiz': if (!b.q || !Array.isArray(b.options) || !(b.answer >= 0 && b.answer < b.options.length) || !b.why) err(`${w} q/options/answer/why`); break;
      case 'diagram':
        if (!DIAG.includes(b.kind)) { err(`${w} kind=${b.kind}`); break; }
        if (b.kind === 'flow' && !b.steps?.length) err(`${w} steps`);
        if (b.kind === 'seq') { if (!b.actors?.length || !b.messages?.length) err(`${w} actors/messages`); else b.messages.forEach((m) => { if (!(m.from in b.actors) || !(m.to in b.actors)) err(`${w} message index out of range`); }); }
        if (b.kind === 'layers' && !b.layers?.length) err(`${w} layers`);
        if (b.kind === 'tree' && !b.root) err(`${w} root`);
        if (b.kind === 'cells' && !b.rows?.length) err(`${w} rows`);
        if (b.kind === 'graph') { const ids = new Set((b.nodes || []).map((n) => n.id)); if (!ids.size) err(`${w} nodes`); (b.edges || []).forEach((e) => { if (!ids.has(e.from) || !ids.has(e.to)) err(`${w} edge refs unknown node`); }); }
        break;
      default: err(`${w} unknown block type`);
    }
  });
}
