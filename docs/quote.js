// Keep the static quote and byline if the collection cannot load.
if (typeof quotes !== "undefined" && quotes.length > 1) {
  const key = "nomobuilds.quote.v1";
  let previous = -1;
  try {
    const stored = localStorage.getItem(key);
    if (stored !== null && quotes[stored]?.text) previous = Number(stored);
  } catch {
    // Storage is optional.
  }

  // Choose uniformly from every card except the last one shown.
  const count = previous < 0 ? quotes.length : quotes.length - 1;
  let index = Math.floor(Math.random() * count);
  if (previous >= 0 && index >= previous) index++;

  const { text, author } = quotes[index];
  const byline = document.getElementById("author");
  document.getElementById("line").textContent = "“" + text + "”";
  byline.textContent = "— " + author;
  byline.href = "credits.html#" + encodeURIComponent(text);

  try {
    localStorage.setItem(key, String(index));
  } catch {
    // The next visit starts with an unrestricted draw.
  }
}
