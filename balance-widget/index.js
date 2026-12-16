/** @lingwindg/balance-widget —— 在界面角落显示账户余额的悬浮挂件，可拖拽吸附。 */
export const name = '@lingwindg/balance-widget';
export const inject = [];

export function parseBalance(text) {
  var m = String(text || "").match(/-?[0-9]+\.?[0-9]*/);
  return m ? Number(m[0]) : NaN;
}

export function formatBalance(n) {
  if (typeof n !== "number" || isNaN(n)) return "--";
  return (n < 0 ? "-" : "") + Math.abs(n).toFixed(2);
}

/** 余额太低时给一句提醒；【warn】是警戒线 */
export function quataWarning(n, warn) {
  if (typeof n !== "number" || isNaN(n)) return "";
  return n < (warn === undefined ? 10 : warn) ? "余额不多啦，记得充一下" : "";
}

/** 生成挂件的小段 HTML（可直接塞进页面角落） */
export function widgetHtml(balance, warn) {
  var b = formatBalance(balance);
  var w = quataWarning(balance, warn);
  return "<div class=\"balance-widget\"><b>" + b + "</b>" + (w ? "<span>" + w + "</span>" : "") + "</div>";
}

export function apply() { return { parseBalance: parseBalance, formatBalance: formatBalance, quataWarning: quataWarning, widgetHtml: widgetHtml }; }
