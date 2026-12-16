/** @lingwindg/media-desk —— 一句话记录灵感，生成脚本、封面与分镜。 */
export const name = '@lingwindg/media-desk';
export const inject = [];

/** 把一句灵感扩成拍场表 */
export function planVideo(ideaText) {
  var idea = String(ideaText || "").trim();
  if (!idea) return { title: "", script: [], coverPrompts: [], shoots: [] };
  var titels = [
    idea + "｜我踩过的 3 个坑",
    "关于" + idea + "，没人告诉你的",
    "花 1 分钟，看懂" + idea,
  ];
  var shots = [
    { shot: 1, line: "开场（3 秒）：一个镜头把问题摆出来 —— " + idea, visual: "近景 · 手写标题卡" },
    { shot: 2, line: "痛点：说说大家容易怎么错", visual: "屏幕录屏 + 口播" },
    { shot: 3, line: "方法：一、二、三 步", visual: "文字要点逐条弹出" },
    { shot: 4, line: "结尾：一句收束 + 引导评论", visual: "回到讲述人正面" },
  ];
  return {
    title: friendlyGet(titels, 0),
    titleOptions: titels,
    shots: shots,
    script: shots.map(function (s) { return s.line; }).join("\n"),
    coverPrompts: [
      "极简平面风封面，主体：" + idea + "，大字标题与一个图标，浅色背景，留白",
      "3D 渲染风封面，主体：" + idea + "，高对比，干净构图",
    ],
  };
}

function friendlyGet(arr, i) { return arr && arr.length > i ? arr[i] : ""; }

export function apply() { return { planVideo: planVideo }; }
