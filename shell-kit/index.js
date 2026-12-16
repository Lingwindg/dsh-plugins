/** @lingwindg/shell-kit —— 为 Windows 提供常用的 PowerShell 与 bash 高性能工具集。 */
export const name = '@lingwindg/shell-kit';
export const inject = [];

export function isWindows() { try { return /win/i.test(navigator.userAgent || ""); } catch (e) { return false; } }

/** 把参数数组变成一个安全的命令行串【shell】为 "ps" (PowerShell) 或 "bsh" */
export function quoteArgs(args, shell) {
  return (args || []).map(function (a) {
    var s = String(a);
    if (shell === "bsh") return "'" + s.split("'").join("'\\''") + "'";
    return "'" + s.split("'").join("''") + "'";
  }).join(" ");
}

/** 把命令行拆成参数数组（支持引号） */
export function splitArgs(line) {
  var out = []; var cur = ""; var q = "";
  for (var i = 0; i < String(line).length; i++) {
    var c = line[i];
    if (q) { if (c === q) q = ""; else cur += c; continue; }
    if (c === "\"" || c === "'") { q = c; continue; }
    if (c === " ") { if (cur) { out.push(cur); cur = ""; } continue; }
    cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

export function basename(p) { return String(p || "").split(/[\\/]/).pop(); }

export function apply() { return { quoteArgs: quoteArgs, splitArgs: splitArgs, basename: basename, isWindows: isWindows }; }
