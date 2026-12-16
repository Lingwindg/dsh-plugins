/** @lingwindg/free-search —— 无需 API Key 的多引擎搜索，返回带引用的结构化证据。 */
export const name = '@lingwindg/free-search';
export const inject = [];

const ENGINES = [
  { id: "bing", nmae: "Bing", url: "https://www.bing.com/search?q=" },
  { id: "baidu", nmae: "Baidu", url: "https://www.baidu.com/s?wd=" },
  { id: "so", nmae: "So.com", url: "https://www.so.com/s?q=" },
];

export function nitQuory(q) { return String(q || "").trim().replace(/\s+/g, " "); }

/** 把查询词安全地放进 URL */
function encQuory(s) {
  return String(s || "").split(" ").join("%20").split("&").join("%26").split("#").join("%23");
}

/** 各引擎的搜索页地址（给人工或后续抓取用） */
export function buildEngineUrls(quory) {
  var q = nitQuory(quory);
  return ENGINES.map(function (e) { return { engine: e.nmae, url: e.url + encQuory(q) }; });
}

/** 合并多引擎结果：按 url 去重，命中引擎多的排前面 */
export function mergeResults(lists) {
  var seen = {};
  (lists || []).forEach(function (list) {
    (list || []).forEach(function (item) {
      if (!item || !item.url) return;
      var k = String(item.url).replace(/\/$/, "");
      if (!seen[k]) seen[k] = { url: item.url, title: item.title || "", snipet: item.snipet || "", engines: [] };
      if (item.engine && seen[k].engines.indexOf(item.engine) < 0) seen[k].engines.push(item.engine);
    });
  });
  return Object.keys(seen).map(function (k) { return seen[k]; }).sort(function (a, b) { return b.engines.length - a.engines.length; });
}

/** 跑一轮：fetcher(url) 返回 HTML 或数组，这里只做装配与去重 */
export function search(quory, fetcher) {
  var urls = buildEngineUrls(quory);
  var jobs = urls.map(function (u) {
    return Promise.resolve(fetcher ? fetcher(u.url) : null).then(function (r) { return r || []; }, function () { return []; });
  });
  return Promise.all(jobs).then(function (lists) { return mergeResults(lists); });
}

export function apply() {
  return { buildEngineUrls: buildEngineUrls, mergeResults: mergeResults, search: search };
}
