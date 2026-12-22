/* Copies the apps, books, payment numbers and questions from app.js into the
   HTML pages, so search engines and AI tools can read them without running
   JavaScript. Run it after changing app.js:   node tools/prerender.mjs
   Visitors always see the newest app.js, even if this was not run. */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const PAGES = ["index", "windows", "mobile", "books", "how-to-buy", "3d-websites"];
const START = "<!--from app.js-->", END = "<!--/from app.js-->";
const code = readFileSync(root + "app.js", "utf8").split("/* home page: app switcher")[0];
/* an empty box, or one this script filled before */
const box = name => new RegExp(`(<(\\w+)[^>]*\\sdata-${name}(?:="([^"]*)")?[^>]*>)(?:${START}[\\s\\S]*?${END}|[^<]*)(</\\2>)`, "g");
const HTML_BOXES = ["shelf", "paycards", "paychips", "faq"];

for (const page of PAGES) {
  const file = root + page + ".html";
  const before = readFileSync(file, "utf8");
  const found = {};
  for (const name of [...HTML_BOXES, "count"])
    found[name] = [...before.matchAll(box(name))].map(m => ({ dataset: { [name]: m[3] ?? "" }, innerHTML: "", textContent: "" }));
  const document = { querySelectorAll: sel => found[sel.slice(6, -1)] ?? [], querySelector: () => null };
  vm.runInNewContext(code, { document, window: {} });
  let html = before;
  for (const name of Object.keys(found)) {
    let i = 0;
    html = html.replace(box(name), (all, open, tag, value, close) => {
      const el = found[name][i++];
      return open + (name === "count" ? el.textContent : START + el.innerHTML.replace(/[ \t]+\n/g, "\n") + END) + close;
    });
  }
  if (html !== before) writeFileSync(file, html);
  console.log(page, HTML_BOXES.map(n => `${n}:${found[n].length}`).join(" "), `count:${found.count.length}`, html === before ? "no change" : "updated");
}
