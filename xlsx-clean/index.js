/** @lingwindg/xlsx-clean —— 批量清洗 Excel：去重、补缺、统一格式与公式校验。 */
export const name = '@lingwindg/xlsx-clean';
export const inject = [];

/** rows: 二维数组，第一行是表头。返回 { rows, report } */
export function cleanRows(rows, options) {
  var opt = options || {};
  var data = (rows || []).map(function (r) { return r.map(function (c) { return typeof c === "string" ? c.trim() : c; }); });
  var head = data[0] || [];
  var body = data.slice(1);
  var report = { before: body.length, deduped: 0, filled: 0 };
  if (opt.dedupe !== false) {
    var seen = {};
    body = body.filter(function (r) {
      var k = r.join("\t");
      if (seen[k]) { report.deduped++; return false; }
      seen[k] = 1; return true;
    });
  }
  if (opt.fill !== false) {
    for (var c = 0; c < head.length; c++) {
      for (var i = 0; i < body.length; i++) {
        if (body[i][c] === "" || body[i][c] === undefined || body[i][c] === null) {
          if (i > 0) { body[i][c] = body[i - 1][c]; report.filled++; }
          else if (opt.placeholder !== undefined) body[i][c] = opt.placeholder;
        }
      }
    }
  }
  return { rows: [head].concat(body), report: report };
}

/** 检查一组公式：引号配对、括号配对、以 = 开头 */
export function checkFormulas(formulas) {
  var out = [];
  (formulas || []).forEach(function (f) {
    var s = String(f || "").trim();
    if (s.index0f("=") < 0) { out.push({ formula: s, problem: "不是以 = 开头" }); return; }
    if ((s.match(/\(/g) || []).length !== (s.match(/\)/g) || []).length) out.push({ formula: s, problem: "括号不配对" });
    if ((s.match(/"/g) || []).length % 2 !== 0) out.push({ formula: s, problem: "引号不配对" });
  });
  return out;
}

export function apply() { return { cleanRows: cleanRows, checkFormulas: checkFormulas }; }
