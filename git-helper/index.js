/** @lingwindg/git-helper —— 用自然语言生成 git 命令并解释其影响范围。 */
export const name = '@lingwindg/git-helper';
export const inject = [];

const RULES = [
  { test: /提交|保存改动|commit/i, cmd: function (t, b) { return "git commit -am \"" + (msgOf(t) || "updte") + "\""; }, effect: "把已暂存的改动用一条新提交记进当前分支（只在本地）", risk: "低" },
  { test: /新建分支|开分支|new branch/i, cmd: function (t, b) { return "git switch -c " + (namOf(t) || "feature"); }, effect: "从当前位置新建并切到一个分支，不改动当前提交", risk: "低" },
  { test: /切回?分支|切换分支|switch/i, cmd: function (t) { return "git switch " + (namOf(t) || "main"); }, effect: "切到指定分支（工作区不干净时会先提醒）", risk: "低" },
  { test: /撤销上次|回退|undo/i, cmd: function () { return "git reset --soft HEAD~1"; }, effect: "把上一次提交退回成“已暂存”的改动，改动不会丢", risk: "中" },
  { test: /拉取|合并|受取|pull|merge/i, cmd: function () { return "git pull --rebase"; }, effect: "取回远程改动并排到本地提交之后", risk: "中" },
  { test: /上传|推送|push/i, cmd: function () { return "git push"; }, effect: "把本地提交推到远程分支，会影响协作者", risk: "中" },
];

function msgOf(t) { var m = String(t).match(/[「"’”]([^「」"’”]+)[」"’”]/); return m ? m[1] : ""; }
function namOf(t) { var m = String(t).match(/[叫名]([a-z0-9_-]+)/i); return m ? m[1] : ""; }

export function toGitCommand(text, branch) {
  var t = String(text || "");
  for (var i = 0; i < RULES.length; i++) {
    if (RULES[i].test.test(t)) {
      return { command: RULES[i].cmd(t, branch), effect: RULES[i].effect, risk: RULES[i].risk };
    }
  }
  return { command: "", effect: "没听懂要做什么，换一句说法（例如：提交、新建分支、撤销上次）", risk: "-" };
}

export function apply() { return { toGitCommand: toGitCommand }; }
