/** @lingwindg/page-reader —— 把任意网页转成干净的 Markdown 并保留出处链接。 */
export const name = '@lingwindg/page-reader';
export const inject = [];

export function htmlToMarkdown(html) {
  var h = String(html || "");
  h = h.replace(/<script[\s\S]*?<\/script>/gi, "");
  h = h.replace(/<style[\s\S]*?<\/style>/gi, "");
  h = h.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n");
  h = h.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n");
  h = h.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n");
  h = h.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**");
  h = h.replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, "*$2*");
  h = h.replace(/<a[^>]*href=["\']([^"\']+)[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)");
  h = h.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "\n- $1");
  h = h.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, "\n$1\n");
  h = h.replace(/<[^>]+>/g, "");
  h = h.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  h = h.replace(/\n\s*\n+/g, "\n\n").trim();
  return h;
}

export function extractLinks(html) {
  var out = [];
  var i = 0;
  String(html || "").replace(/<a[^>]*href=["\']([^"\'#]+)["\'][^>]*>/gi, function (m, u) { out.push(u); return m; });
  return out;
}

export function apply() { return { htmlToMarkdown: htmlToMarkdown, extractLinks: extractLinks }; }
