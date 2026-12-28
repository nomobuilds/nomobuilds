import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const read = (path) => readFileSync(new URL("../docs/" + path, import.meta.url), "utf8");
const quotes = runInNewContext(read("quotes.js") + "\nquotes");
const html = read("index.html");
const script = read("quote.js");
const credits = read("credits.html");
const creditScript = credits.match(/<script>([\s\S]*?)<\/script>/)[1];

function visit(localStorage, random, collection = quotes) {
  const nodes = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => [id, {}]));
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
  assert.ok(html.includes(fallback.author) && credits.includes(fallback.source));
  assert.equal(visit(null, Math.random, []).line.textContent, undefined);
});

test("the profile card has no pager, shuffle prompt or source row", () => {
  const readme = read("../README.md");
  for (const surface of [html, readme, read("assets/how-i-think.svg")]) {
    assert.doesNotMatch(surface, /<button|id="idx"|shuffle|essay title|CC BY|\d+\s*\/\s*200/i);
  }
  assert.match(html, /src="quote.js"/);
  assert.match(readme, /Approximate profile views/);
});

test("every draw has the matching author and separate credit even without storage", () => {
  quotes.forEach((card, index) => {
    const { line, author } = visit(null, () => (index + 0.5) / quotes.length);
    assert.equal(line.textContent, "“" + card.text + "”");
    assert.equal(author.textContent, "— " + card.author);
    const nodes = Object.fromEntries(
      [...credits.matchAll(/ id="([^"]+)"/g)].map(([, id]) => [id, {}]),
    );
    runInNewContext(creditScript, {
      document: { getElementById: (id) => nodes[id] },
      quotes,
      location: new URL(author.href, "https://nomobuilds.github.io/nomobuilds/"),
    });
    assert.equal(nodes.author.textContent, card.author);
    assert.equal(nodes.essay.href, card.source);
    assert.equal(nodes.essay.textContent, card.title);
    assert.equal(nodes.line.textContent, line.textContent);
  });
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
