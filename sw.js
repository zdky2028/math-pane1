/* 拾星 · Service Worker —— 导航走网络优先（保证每次更新立刻可见），静态资源走缓存优先 */
const V = "shixing-v8";
const CORE = ["./", "./index.html", "./manifest.json", "./data.js", "./data_intuition.js", "./data_intuition_index.js", "./assets/katex.css", "./icon-192.png", "./icon-512.png", "./cover.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(V).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          // 只缓存正常页面，绝不把 5xx/错误页写进缓存（否则失败一次就长期白屏）
          const isHome = /\/(index\.html)?$/.test(new URL(req.url).pathname);
          if (isHome && res && res.ok && (res.headers.get("content-type") || "").includes("text/html")) {
            const copy = res.clone();
            caches.open(V).then((c) => c.put("./index.html", copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")))
    );
    return;
  }
  // 数据脚本与 SW 自身必须网络优先：否则旧缓存会挡住新卡片
  const u = new URL(req.url);
  const fresh = /\/(data[^/]*\.js|sw\.js)$/.test(u.pathname);
  if (fresh) {
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(V).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || Response.error()))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.status === 200 && new URL(req.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(V).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => hit))
  );
});
