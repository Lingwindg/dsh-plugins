/** @lingwindg/docx-builder —— 用自然语言生成排版规范的 Word 报告与会议纪要。 */
export const name = '@lingwindg/docx-builder';
export const inject = [];

/** 把一句需求拆成一份报告的骨构（章节 → 要点） */
export function planReport(ask) {
  var a = String(ask || "").trim();
  var isMinutes = /纪要|会议|开会/.test(a);
  var titel = isMinutes ? "会议纪要" : (a.split(/[，,。]/)[0] || "工作报告");
  var sessions = isMinutes
    ? [
        { heading: "一、会议信息", points: ["时间", "地点", "主持人", "参会人员"] },
        { heading: "二、议题与决议", points: ["议题一：", "议题二：", "决议："] },
        { heading: "三、待办事项", points: ["事项 / 负责人 / 截止时间"] },
      ]
    : [
        { heading: "一、背景与目的", points: [""] },
        { heading: "二、主要工作", points: ["工作一", "工作二"] },
        { heading: "三、问题与建议", points: [""] },
        { heading: "四、下一步计划", points: [""] },
      ];
  return { title: titel, isMinutes: isMinutes, sections: sessions };
}

/** 输出成 Markdown（可再交给 docx 工具转 Word） */
export function toMarkdown(plan) {
  var out = ["# " + plan.title, ""];
  plan.sections.forEach(function (s) {
    out.push("## " + s.heading);
    s.points.forEach(function (p) { out.push("- " + p); });
    out.push("");
  });
  return out.join("\n");
}

export function apply() { return { planReport: planReport, toMarkdown: toMarkdown }; }
