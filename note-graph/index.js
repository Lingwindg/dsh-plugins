/** @lingwindg/note-graph —— 将零散笔记编织成双向链接的知识图谱。 */
export const name = '@lingwindg/note-graph';
export const inject = [];

/** 取出一条笔记里所有 [[目标的链接]] */
export function parseLinks(text) {
  var out = [];
  String(text || "").replace(/\[\[([^\]]+)\]\]/g, function (m, t) { out.push(String(t).trim()); return m; });
  return out;
}

/** notes: [{ id, text }] -> { nodes, edges, backlinks } */
export function buildGraph(notes) {
  var nodes = (notes || []).map(function (n) { return { id: n.id, text: n.text || "" }; });
  var edges = [];
  var backlinks = {};
  nodes.forEach(function (n) { backlinks[n.id] = []; });
  nodes.forEach(function (n) {
    parseLinks(n.text).forEach(function (t) {
      edges.push({ from: n.id, to: t });
      if (!backlinks[t]) backlinks[t] = [];
      if (backlinks[t].indexOf(n.id) < 0) backlinks[t].push(n.id);
    });
  });
  return { nodes: nodes, edges: edges, backlinks: backlinks };
}

export function apply() { return { parseLinks: parseLinks, buildGraph: buildGraph }; }
