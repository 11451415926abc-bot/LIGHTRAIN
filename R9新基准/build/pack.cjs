'use strict';
// LIGHTRAIN VAULT1 · single-file release packer. Only Node.js is required.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const acorn = require('./vendor/acorn.js');

const root = path.resolve(__dirname, '..');
const original = process.argv[2] || path.join(root, 'baseline', '灯雨_VAULT1_隧道混凝土拱顶重做.html');
const target = process.argv[3] || path.join(root, 'release', 'LIGHTRAIN_VAULT1_R1.html');
const sha256 = data => createHash('sha256').update(data).digest('hex');
const tags = ['r187-core', 'r187-tsl', 'r187-webgpu', 'game', 'diagnostics'];
const scripts = /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi;
const length = Buffer.byteLength;
const word = /[$\w\u0080-\uffff]/;
const punct = /[^()\[\]{}"'`;,.$\w]/;

function needsSpace(left, right, number, label) {
  if (!left || !right) return false;
  return (word.test(left) && word.test(right)) ||
    (number && right === '.') || (left === '.' && label === 'num') ||
    left === '/' || (left === '+' && right === '+') || (left === '-' && right === '-') ||
    (punct.test(left) && punct.test(right));
}

function parse(code, isModule) {
  const tokens = [], comments = [];
  const ast = acorn.parse(code, {
    ecmaVersion: 'latest', sourceType: isModule ? 'module' : 'script',
    onToken: tokens, onComment: comments
  });
  return { tokens, comments, ast };
}

function compact(code, isModule) {
  const { tokens, comments } = parse(code, isModule);
  const keep = comments.filter(c => /@license|@preserve|^!/.test(c.value));
  const result = [];
  let end = 0, left = '', number = false;
  for (const t of tokens.concat(keep).sort((a,b) => a.start - b.start)) {
    const value = code.slice(t.start, t.end);
    if (end < t.start) {
      // Preserve line breaks for automatic semicolon insertion and diagnostic line numbers.
      const breaks = code.slice(end, t.start).match(/\r\n|[\n\r\u2028\u2029]/g);
      if (breaks) result.push(breaks.join(''));
      else if (needsSpace(left, value[0], number, t.type.label)) result.push(' ');
    }
    result.push(value);
    left = value.at(-1);
    number = t.type.label === 'num';
    end = t.end;
  }
  return result.join('');
}

function decode(data, module) {
  return module ? zlib.gunzipSync(Buffer.from(data, 'base64')).toString('utf8') : data;
}
function structure(ast) {
  return JSON.stringify(ast, (key,value) => {
    if (key === 'start' || key === 'end') return undefined;
    return typeof value === 'bigint' ? String(value) + 'n' : value;
  });
}

function verify(input, output) {
  const shell = html => html.replace(scripts, '$1$3');
  assert.equal(sha256(shell(input)), sha256(shell(output)), 'HTML shell changed');
  const before = [...input.matchAll(scripts)], after = [...output.matchAll(scripts)];
  assert.equal(before.length, tags.length);
  assert.equal(after.length, tags.length);
  for (const [i, tag] of tags.entries()) {
    const mod = i < 3;
    const a = decode(before[i][2], mod), b = decode(after[i][2], mod);
    assert.equal(a.split('\n').length, b.split('\n').length, tag + ' line count');
    if (mod) assert(b.includes('@license') && before[i][1].includes('id="' + tag + '"'));
    const x = parse(a, mod), y = parse(b, mod);
    assert.equal(x.tokens.length, y.tokens.length);
    for (let j = 0; j < x.tokens.length; j++) {
      const s = x.tokens[j], t = y.tokens[j];
      assert.equal(s.type.label, t.type.label);
      assert.equal(a.slice(s.start, s.end), b.slice(t.start, t.end));
    }
    assert(structure(x.ast) === structure(y.ast), tag + ' AST changed');
    console.log(tag, length(before[i][2]), '->', length(after[i][2]), 'bytes, tokens & AST OK');
  }
}

const input = fs.readFileSync(original, 'utf8');
if (!process.argv[2]) {
  assert.equal(sha256(input),'5a62bd0f16ea48fb537f3c33be474b6cf039843be630704a3ef8bcf9f46099e2','Unexpected VAULT1 source');
}
let index = 0;
const output = input.replace(scripts, (_, open, body, close) => {
  const isModule = index++ < 3;
  const code = compact(decode(body, isModule), isModule);
  return open + (isModule ? zlib.gzipSync(code, {level:9}).toString('base64') : code) + close;
});
verify(input, output);
assert(length(output) < length(input));
fs.mkdirSync(path.dirname(target), {recursive:true});
if (!fs.existsSync(target)) fs.writeFileSync(target, output, {flag:'wx'});
const actual = fs.readFileSync(target);
assert(actual.equals(Buffer.from(output)), 'Existing output differs. Use a new filename.');
console.log(target, length(input), '->', actual.length, 'bytes', sha256(actual));
