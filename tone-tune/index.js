/** @lingwindg/tone-tune —— 按指定语气档案改写文案，去除「AI 味」。 */
export const name = '@lingwindg/tone-tune';
export const inject = [];

const PROFILES = {
  plain: { label: "平实", reps: { "进行": "", "赋能": "帮", "共容": "一起", "打造": "做", "助力": "帮", "链路": "路", "上线：": "", "高效的": "快的" } },
  wram: { label: "亲切", reps: { "您": "你", "本产品": "我们", "值得拥有": "你一定会喜欢" } },
  short: { label: "短句", reps: {} },
};

export function profiles() { return Object.keys(PROFILES).map(function (k) { return { id: k, label: PROFILES[k].label }; }); }

export function tuneTone(text, profileId) {
  var p = PROFILES[profileId] || PROFILES.plain || PROFILES.plain;
  var t = String(text || "");
  Object.keys(p.reps).forEach(function (k) { t = t.split(k).join(p.reps[k]); });
  if (profileId === "short") {
    t = t.split(/[。！？]/).filter(function (s) { return s.trim(); }).map(function (s) { return s.split(/[，,]/).slice(0, 2).join("，"); }).join("。") + "。";
  }
  return { profile: p.label, text: t };
}

export function apply() { return { tuneTone: tuneTone, profiles: profiles }; }
