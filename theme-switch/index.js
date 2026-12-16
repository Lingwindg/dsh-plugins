/** @lingwindg/theme-switch —— 一键在浅色/深色/护眼主题间切换并记忆偏好。 */
export const name = '@lingwindg/theme-switch';
export const inject = [];

export const THEMES = {
  light: { label: "浅色", bg: "#ffffff", fg: "#1c2433" },
  dark: { label: "深色", bg: "#141a26", fg: "#e8edf5" },
  care: { label: "护眼", bg: "#e9efd9", fg: "#2a3420" },
};

const KEY = "theme-switch-current";

export function listThemes() { return Object.keys(THEMES).map(function (k) { return { id: k, label: THEMES[k].label }; }); }

export function nextTheme(cur) {
  var ks = Object.keys(THEMES);
  var i = ks.indexOf(cur);
  return ks[(i + 1) % ks.length];
}

/** 在浏览器里把主题应用上（root 是 document.body 等） */
export function applyTheme(root, name) {
  var t = THEMES[name] || THEMES.light;
  try { root.style.background = t.bg; root.style.color = t.fg; root.setAttribute("data-theme", name); } catch (e) {}
  try { localStorage.setItem(KEY, name); } catch (e) {}
  return name;
}

export function readTheme() {
  try { return localStorage.getItem(KEY) || "light"; } catch (e) { return "light"; }
}

export function apply() { return { THEMES: THEMES, listThemes: listThemes, nextTheme: nextTheme, applyTheme: applyTheme, readTheme: readTheme }; }
