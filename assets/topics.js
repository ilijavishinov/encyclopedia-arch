// Site settings: written by tools/new_site.py (JSON between the SITE markers; the tools read it too).
//   title, brand (topbar HTML), tagline, key (prefix of the browser's saved settings), timeline (true, false, or
//   { segs: [[from, to, share], ...], ticks: [...], eras: [[from, to, "name"], ...] }), python, safetyFirst
window.SITE = /*SITE*/{
  "title": "Interactive Building Atlas",
  "brand": "Interactive <span>Building</span> Atlas",
  "tagline": "How buildings stand up, keep out the weather and get built: construction and architecture, one idea per page, each with a live lab.",
  "key": "arch",
  "timeline": true,
  "python": false,
  "safetyFirst": false,
  "skill": "arch-page",
  "subject": "Construction and architecture: loads and structures, materials, building physics, services, construction and the history of architecture",
  "github": "ilijavishinov"
}/*SITE*/;

// Areas in learning order: written by tools/import_curriculum.py from research/curriculum.md (JSON between the CATS markers).
//   key: { name, short (timeline lanes and buttons), dir (folder under topics/), color (theme series slot "s1".."s8") }
window.CATS = /*CATS*/{
}/*CATS*/;

// Registry of every topic page, appended by tools/newpage.py. Array order = the learning path (prev/next links).
// Area `dir` = its folder: topics/<dir>/<slug>/ holds the page (index.html) and, on sites with Python, its script.
// `year` (or null) places the page on the timeline; `who` and `paper` are the historical anchors (may be empty).
window.TOPICS = [
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
