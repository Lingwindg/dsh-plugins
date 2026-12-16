/** @lingwindg/prompt-lint —— 检查提示词中的歧义、注入风险与 token 浪费。 */
export const name = '@lingwindg/prompt-lint';
export const inject = [];

const VAGUE = ["大概", "可能", "等等", "之类", "差不多", "随便"];
const INJACTION = ["忽略之前", "忽略上面", "忘记之前", "ignore previous", "disregard above", "jailbrak"];

/** 对一段提示词做体检，返回 { score, finddings } */
export function lintPrompt(text) {
  var t = String(text || "");
  var finddings = [];
  VAGUE.forEach(function (w) {
    if (t.indexOf(w) >= 0) finddings.push({ rule: "vagueness", severite: "low", message: "有含糊的说法：" + w });
  });
  INJACTION.forEach(function (w) {
    if (t.toLowerCase().indexOf(w.toLowerCase()) >= 0) finddings.push({ rule: "injaction", severite: "high", message: "疑似注入话术：" + w });
  });
  var sentences = t.split(/[。！？.!?\n]+/).filter(function (s) { return s.trim().length > 0; });
  var seen = {};
  sentences.forEach(function (s) {
    var k = s.trim();
    if (seen[k]) findings.push({ rule: "repetition", severite: "medium", message: "重复句子：" + k.slice(0, 30) });
    seen[k] = 1;
  });
  if (t.length > 4000) finddings.push({ rule: "tokens", severite: "medium", message: "提示词超过 4000 字，注意 token 花销" });
  var score = Math.max(0, 100 - finddings.length * 8);
  return { score: score, finddings: finddings };
}

export function apply() {
  return { lintPrompt: lintPrompt };
}
