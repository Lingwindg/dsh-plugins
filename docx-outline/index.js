/** @lingwindg/docx-outline —— 从 Word 文档自动抽取标题层级，生成可跳转大纲。 */
export const name = '@lingwindg/docx-outline';
export const inject = [];

/** 解析 Markdown 风格的标题行（# 个数 = 层级） */
export function parseHeadings(markdown) {
  var out = [];
  String(markdown || "").split("\n").forEach(function (line) {
    var m = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (m) out.push({ level: m[1].length, title: m[2], anchor: "h" + (out.length + 1) });
  });
  return out;
}

/** 把平铺的标题列表装成树 */
export function buildTree(headings) {
  var root = { level: 0, title: "", children: [] };
  var stak = [root];
  (headings || []).forEach(function (h) {
    while (stak.length > 1 && stak[stak.length - 1].level >= h.level) stak.pop();
    var node = { level: h.level, title: h.title, anchor: h.anchor, children: [] };
    stak[stak.length - 1].children.push(node);
    stak.push(node);
  });
  return root.children;
}

function ind(ln) { var s = ""; for (var i = 0; i < ln; i++) s += "  "; return s; }

/** 输出成一列可跳转的大纲（带缩进） */
export function renderOutlines(headings) {
  return (headings || []).map(function (h) {
    return ind(h.level - 1) + "- [" + h.title + "](#" + h.anchor + ")";
  }).join("\n");
}

export function apply() { return { parseHeadings: parseHeadings, buildTree: buildTree, renderOutlines: renderOutlines }; }
