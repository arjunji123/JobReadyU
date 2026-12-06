// Tiny multi-language tokenizer: returns per-line arrays of {c: className, s: text}
const KW = new Set(`abstract async await break case catch class const continue debugger default delete do else enum export extends finally for from function get if implements import in instanceof interface let new of private protected public readonly return set static super switch this throw try type typeof var void while with yield as def elif except lambda pass raise None True False and or not is global nonlocal self print fn mut impl pub use match package final synchronized throws int long float double boolean char string number any unknown never null undefined true false SELECT FROM WHERE JOIN LEFT RIGHT INNER OUTER FULL ON GROUP BY ORDER HAVING LIMIT OFFSET INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE ALTER DROP INDEX PRIMARY KEY FOREIGN REFERENCES NOT NULL UNIQUE DEFAULT AS AND OR IN IS LIKE BETWEEN DISTINCT UNION ALL CASE WHEN THEN ELSE END WITH OVER PARTITION BEGIN COMMIT ROLLBACK EXISTS select from where join left right inner outer group order having limit offset insert into values update delete create table alter drop index primary key foreign references unique default and in is like between distinct union all case when then else end with over partition begin commit rollback exists echo cd git npm npx sudo docker`.split(/\s+/));

const rules = [
  ['cm', /^(\/\/.*)/],
  ['st', /^(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/],
  ['nu', /^\b\d[\d_]*(?:\.\d+)?\b/],
  ['fl', /^--?[a-zA-Z][\w-]*/],
  ['id', /^[A-Za-z_$][\w$]*/],
  ['op', /^(=>|===|!==|==|!=|<=|>=|&&|\|\||\?\?|\.\.\.|[+\-*/%=<>!&|^~?:])/],
  ['pn', /^[{}()[\];,.@]/],
  ['ws', /^\s+/],
];

export function highlight(code, lang = '') {
  const isBash = ['bash', 'sh', 'shell', 'zsh', 'terminal'].includes(lang);
  const isHtml = ['html', 'xml', 'jsx', 'tsx'].includes(lang);
  const hashLang = ['bash','sh','shell','zsh','terminal','python','py','yaml','yml','dockerfile','toml','env','ini'].includes(lang);
  const sqlLang = ['sql','postgres','psql','plpgsql'].includes(lang);
  let inBlock = false;
  return code.split('\n').map((line) => {
    const out = [];
    let rest = line;
    while (rest.length) {
      if (inBlock) {
        const end = rest.indexOf('*/');
        if (end < 0) { out.push({ c: 'cm', s: rest }); rest = ''; } else { out.push({ c: 'cm', s: rest.slice(0, end + 2) }); rest = rest.slice(end + 2); inBlock = false; }
        continue;
      }
      if (rest.startsWith('/*')) {
        const end = rest.indexOf('*/', 2);
        if (end >= 0) { out.push({ c: 'cm', s: rest.slice(0, end + 2) }); rest = rest.slice(end + 2); }
        else { out.push({ c: 'cm', s: rest }); rest = ''; inBlock = true; }
        continue;
      }
      if ((hashLang && rest[0] === '#') || (sqlLang && rest.startsWith('--'))) { out.push({ c: 'cm', s: rest }); rest = ''; continue; }
      if (isHtml && rest[0] === '<') {
        const m = rest.match(/^<\/?[A-Za-z][\w.-]*|^<!--.*?-->|^\/?>/);
        if (m) { out.push({ c: m[0].startsWith('<!--') ? 'cm' : 'tg', s: m[0] }); rest = rest.slice(m[0].length); continue; }
      }
      let hit = false;
      for (const [c, re] of rules) {
        if (c === 'fl' && !isBash) continue;
        const m = rest.match(re);
        if (!m) continue;
        let cls = c, s = m[0];
        if (c === 'id') {
          const after = rest.slice(s.length);
          if (KW.has(s)) cls = 'kw';
          else if (/^\s*\(/.test(after)) cls = 'fn';
          else if (/^[A-Z]/.test(s)) cls = 'ty';
          else if (out.length && out[out.length - 1].s === '.' ) cls = 'pr';
          else cls = 'id';
        }
        out.push({ c: cls, s }); rest = rest.slice(s.length); hit = true; break;
      }
      if (!hit) { out.push({ c: 'id', s: rest[0] }); rest = rest.slice(1); }
    }
    return out;
  });
}
