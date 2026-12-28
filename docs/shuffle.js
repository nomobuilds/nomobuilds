// The HTML holds a complete, credited quote if the collection cannot load.
if (typeof quotes !== "undefined" && quotes.length > 1) {
  const key = "nomobuilds.quote.v1";
  const next = document.getElementById("next");
  const source = document.getElementById("source");
  let previous = -1;
  try {
    const stored = localStorage.getItem(key);
    if (stored !== null && quotes[stored]?.text) previous = Number(stored);
  } catch {
    // Storage is optional. Shuffling still works within the page.
  }

  const remaining = [];
  function draw() {
    if (!remaining.length) {
      for (let i = 0; i < quotes.length; i++) remaining.push(i);
    }
    // Sample without replacement. Skip the previous card on a fresh deck.
    const fresh = remaining.length === quotes.length && previous >= 0;
    let slot = Math.floor(Math.random() * (remaining.length - Number(fresh)));
    if (fresh && slot >= previous) slot++;
    const [index] = remaining.splice(slot, 1);
    previous = index;
    const { text, author, title, source: url } = quotes[index];
    document.getElementById("idx").textContent = index + 1 + " / " + quotes.length;
    document.getElementById("line").textContent = "“" + text + "”";
    document.getElementById("author").textContent = "— " + author;
    source.textContent = text === title ? "Essay title" : title;
    source.href = url;
    try {
      localStorage.setItem(key, String(index));
    } catch {
      // The next visit starts with an unrestricted draw.
    }
  }

  draw();
  next.onclick = draw;
  next.hidden = false;
}
