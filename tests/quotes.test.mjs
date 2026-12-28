import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const read = (path) => readFileSync(new URL("../docs/" + path, import.meta.url), "utf8");
const quotes = runInNewContext(read("quotes.js") + "\nquotes");
const html = read("index.html");
const script = read("shuffle.js");

function visit(localStorage, random, collection = quotes) {
  const nodes = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => [id, {}]));
  nodes.next.hidden = true;
  const document = { getElementById: (id) => nodes[id] };
  runInNewContext(script, {
    document,
    quotes: collection,
    localStorage,
    Math: { floor: Math.floor, random },
  });
  return nodes;
}

test("distinct, attributed selections with direct essay links and a matching fallback", () => {
  assert.ok(quotes.length >= 200);
  assert.equal(new Set(quotes.map(({ text }) => text.toLowerCase())).size, quotes.length);
  for (const { author, title, source, text } of quotes) {
    assert.ok(author.trim() && title.trim() && text.trim());
    assert.match(
      source,
      /^https:\/\/yoshi389111\.github\.io\/kinokobooks\/(prog|soft|mngr)_en\/[\w.,%-]+\.htm$/,
    );
  }
  const fallback = quotes.find(({ text }) => html.includes("“" + text + "”"));
  assert.ok(html.includes(fallback.source) && html.includes(fallback.author));
  assert.match(html, /<button\b[^>]*\bhidden\b[^>]*id="next"/);
  assert.equal(visit(null, Math.random, []).next.hidden, true);
});

test("each card appears once per cycle, with its own credit, even when storage is blocked", () => {
  for (const random of [() => 0, () => 0.999999, Math.random]) {
    const page = visit(null, random);
    assert.equal(page.next.hidden, false);
    let previous;
    for (let cycle = 0; cycle < 2; cycle++) {
      const seen = new Set();
      for (let i = 0; i < quotes.length; i++) {
        const { line, author, source } = page;
        const card = quotes.find(({ text }) => line.textContent === "“" + text + "”");
        assert.notEqual(previous, card);
        assert.equal(author.textContent, "— " + card.author);
        assert.equal(source.href, card.source);
        assert.equal(source.textContent, card.title === card.text ? "Essay title" : card.title);
        seen.add(card);
        previous = card;
        page.next.onclick();
      }
      assert.equal(seen.size, quotes.length);
    }
  }
});

test("a reload skips the last card, and stale storage is harmless", () => {
  const store = new Map();
  const storage = {
    getItem: (key) => store.get(key),
    setItem: (key, value) => store.set(key, value),
  };
  const first = visit(storage, () => 0).line.textContent;
  assert.notEqual(visit(storage, () => 0).line.textContent, first);
  assert.equal(visit({ getItem: () => "99999" }, () => 0).line.textContent, first);
});
