// Searches a small index of every page. Nothing leaves the browser.
const box = document.getElementById("search"), list = document.getElementById("results");
let index;

async function search() {
  const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) { list.hidden = true; return; }
  index ??= fetch(box.dataset.index).then(r => r.json()).then(pages => pages.map(page => {
    // The index holds HTML entities such as &amp;, so let the browser decode them.
    page.text = new DOMParser().parseFromString(page.text, "text/html").documentElement.textContent;
    return page;
  }));
  const pages = await index;
  const found = pages.map(page => {
    const title = page.title.toLowerCase(), text = page.text.toLowerCase();
    if (!words.every(w => title.includes(w) || text.includes(w))) return null;
    const score = words.reduce((n, w) => n + (title.includes(w) ? 20 : 0) + text.split(w).length - 1, 0);
    const start = text.indexOf(words[0]) - 40, at = start > 0 ? page.text.indexOf(" ", start) + 1 : 0;
    return { page, score, excerpt: (at ? "…" : "") + page.text.slice(at, at + 110).replace(/\s\S*$/, "") + "…" };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 6);

  list.replaceChildren(...(found.length ? found.map(({ page, excerpt }) => {
    const item = document.createElement("li"), link = document.createElement("a"), small = document.createElement("small");
    link.href = page.url;
    link.textContent = page.title;
    small.textContent = excerpt;
    link.append(small);
    item.append(link);
    return item;
  }) : [Object.assign(document.createElement("li"), { textContent: "No pages match. Try a shorter word.", className: "none" })]));
  list.hidden = false;
}

box.addEventListener("input", search);
box.addEventListener("focus", search);
document.addEventListener("click", e => { if (!e.target.closest(".search")) list.hidden = true; });
document.addEventListener("keydown", e => {
  if (e.key === "/" && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); box.focus(); }
  if (e.key === "Escape") { list.hidden = true; box.blur(); }
  if (!["ArrowDown", "ArrowUp"].includes(e.key) || list.hidden || !e.target.closest(".search")) return;
  const stops = [box, ...list.querySelectorAll("a")];
  const next = stops[stops.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1)];
  if (next) { e.preventDefault(); next.focus(); }
});
