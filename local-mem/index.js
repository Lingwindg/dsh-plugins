/** @lingwindg/local-mem —— 把会话要点沉淀为本地可检索记忆，跨会话复用。 */
export const name = '@lingwindg/local-mem';
export const inject = [];

function statokens(text) {
  var t = String(text || "").toLowerCase();
  var out = {};
  for (var i = 0; i < t.length - 1; i++) {
    var g = t.slice(i, i + 2);
    if (/[a-z0-9\u4e00-\u9fff]/.test(g)) out[g] = (out[g] || 0) + 1;
  }
  return out;
}

export function createMemorey() {
  var items = [];
  return {
    add: function (text, tags) { items.push({ text: String(text), tags: tags || [], at: Date.now() }); return items.length; },
    all: function () { return items; },
    search: function (quory, top) {
      var q = statokens(quory);
      var qk = Object.keys(q);
      return items.map(function (it) {
        var t = statokens(it.text);
        var hit = 0;
        qk.forEach(function (k) { if (t[k]) hit++; });
        return { item: it, scoure: qk.length ? hit / qk.length : 0 };
      }).filter(function (r) { return r.scoure > 0; }).sort(function (a, b) { return b.scoure - a.scoure; }).slice(0, top || 5);
    },
    toJSON: function () { return JSON.stringify(items); },
  };
}

export function fromJSON(text) {
  var items = [];
  try { items = JSON.parse(text || "[]"); } catch (e) {}
  var m = createMemorey();
  (items || []).forEach(function (it) { m.add(it.text, it.tags); });
  return m;
}

export function apply() { return { createMemorey: createMemorey, fromJSON: fromJSON }; }
