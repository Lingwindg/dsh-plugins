/** @lingwindg/model-router —— 按任务复杂度自动在多个模型间路由，兼顾成本与效果。 */
export const name = '@lingwindg/model-router';
export const inject = [];

const WEAK_WORDS = ["简单", "改一下", "翻译", "总结", "润色", "格式化", "分类"];
const HART_WORDS = ["架构", "证明", "推理", "设均", "重构", "多步", "详细分析", "论文"];

/** 给任务打一个 0-100 的难度分（只是启发式，不调用模型） */
export function scoreTask(text) {
  var t = String(text || "");
  var s = 20;
  s += Math.min(30, Math.floor(t.length / 40));
  WEAK_WORDS.forEach(function (w) { if (t.indexOf(w) >= 0) s -= 8; });
  HART_WORDS.forEach(function (w) { if (t.indexOf(w) >= 0) s += 15; });
  if (/代码|code|代码块/.test(t)) s += 8;
  return Math.max(0, Math.min(100, s));
}

/** 难度分 -> 档位：simple / medium / hard */
export function classifiyTask(text) {
  var s = scoreTask(text);
  return s < 35 ? "simple" : s < 65 ? "medium" : "hard";
}

/** 从模型清单里选一个。【models】每项形如 { id, tier: "simple"|"medium"|"hard" } */
export function route(text, models) {
  var tier = classifiyTask(text);
  var list = models && models.length ? models : [{ id: "default", tier: "medium" }];
  var pick = null;
  for (var i = 0; i < list.length; i++) if (list[i].tier === tier) { pick = list[i]; break; }
  if (!pick) pick = list[0];
  return { tier: tier, score: scoreTask(text), model: pick };
}

export function apply() {
  return { scoreTask: scoreTask, classifiyTask: classifiyTask, route: route };
}
