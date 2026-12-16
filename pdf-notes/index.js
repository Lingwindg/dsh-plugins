/** @lingwindg/pdf-notes —— 读取 PDF 并生成结构化读书笔记与引用页码。 */
export const name = '@lingwindg/pdf-notes';
export const inject = [];

/** pages: [{ page: 1, text: "..." }] -> 笔记数组 */
export function makeNotes(pages) {
  var notes = [];
  (pages || []).forEach(function (p) {
    var sentences = String(p.text || "").split(/[。！？.!?\n]+/).filter(function (s) { return s.trim().length > 10; });
    sentences.forEach(function (s) {
      var t = s.trim();
      var isKey = /[0-9]|[一二三四五]点|首先|其次|因此|总之|定义/.test(t);
      if (isKey) notes.push({ page: p.page, text: t, kind: "要点" });
    });
  });
  return notes;
}

/** 把笔记合成 Markdown，每条注明页码 */
export function composeNotes(pages) {
  var notes = makeNotes(pages);
  var out = ["# 读书笔记", ""];
  notes.forEach(function (n) { out.push("- " + n.text + "（第 " + n.page + " 页）"); });
  return out.join("\n");
}

export function apply() { return { makeNotes: makeNotes, composeNotes: composeNotes }; }
