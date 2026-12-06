// Compiles and runs the code behind coding questions so answers come from the compiler, not the model.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { collapse, sha } from "./lib.mjs";

const EXE = process.platform === "win32" ? ".exe" : "";
const TIMEOUT_MS = 4000;

// Find a compiler on PATH, in QB_TOOLCHAIN, or in winget's WinLibs install folder.
function findTool(name) {
  const dirs = [process.env.QB_TOOLCHAIN, ...(process.env.PATH ?? "").split(path.delimiter)].filter(Boolean);
  if (process.platform === "win32" && process.env.LOCALAPPDATA) {
    const pkgs = path.join(process.env.LOCALAPPDATA, "Microsoft", "WinGet", "Packages");
    if (fs.existsSync(pkgs))
      for (const d of fs.readdirSync(pkgs)) if (/WinLibs/i.test(d)) dirs.push(path.join(pkgs, d, "mingw64", "bin"));
  }
  for (const d of dirs) {
    const p = path.join(d, name + EXE);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

// A command works only if "<cmd> <args> --version" exits 0 (skips the Windows Store python stub).
function probe(cmd, pre = []) {
  const r = spawnSync(cmd, [...pre, "--version"], { encoding: "utf8", timeout: 15000, windowsHide: true });
  return r.status === 0 ? { cmd, pre, version: ((r.stdout || "") + (r.stderr || "")).trim().split("\n")[0] } : null;
}
function findPython() {
  const cands = process.platform === "win32" ? [["py", ["-3"]], ["python3", []], ["python", []]] : [["python3", []], ["python", []]];
  for (const [c, pre] of cands) { const p = probe(c, pre); if (p) return p; }
  return null;
}
function findJava() {
  const home = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, "bin") : null;
  const javac = (home && fs.existsSync(path.join(home, "javac" + EXE)) ? path.join(home, "javac" + EXE) : null) ?? findTool("javac");
  const java = javac ? path.join(path.dirname(javac), "java" + EXE) : findTool("java");
  return javac && java && fs.existsSync(java) ? { javac, java } : null;
}

let tools;
export function toolchain() {
  if (!tools) {
    const py = findPython();
    const jv = findJava();
    tools = { gcc: findTool("gcc"), gxx: findTool("g++"), clang: findTool("clang"), clangxx: findTool("clang++"),
      python: py ? [py.cmd, ...py.pre].join(" ") + "  (" + py.version + ")" : null, javac: jv?.javac ?? null, java: jv?.java ?? null };
    tools._py = py;
    tools._java = jv;
  }
  return tools;
}

// Flags that turn the classic bad-exam-question bugs into hard errors.
const STRICT_C = ["-Wall", "-Wextra", "-Werror=uninitialized", "-Werror=maybe-uninitialized", "-Werror=sequence-point",
  "-Werror=format", "-Werror=return-type", "-Werror=implicit-function-declaration", "-Werror=int-conversion",
  "-Werror=array-bounds", "-Werror=div-by-zero", "-Werror=main"];
const UBSAN = ["-fsanitize=undefined,bounds", "-fsanitize-trap=all"];

function compile(cc, src, out, flags, lang) {
  const std = lang === "cpp" ? "-std=c++17" : "-std=c11";
  const args = [std, ...flags, src, "-o", out, ...(lang === "c" ? ["-lm"] : [])];
  const r = spawnSync(cc, args, { encoding: "utf8", timeout: 30000 });
  return { ok: r.status === 0, log: (r.stderr || "") + (r.stdout || "") + (r.error ? String(r.error) : "") };
}

function run(exe, stdin, argv = [], env, timeout = TIMEOUT_MS) {
  const r = spawnSync(exe, argv, { input: stdin ?? "", encoding: "utf8", timeout, windowsHide: true, ...(env ? { env: { ...process.env, ...env } } : {}) });
  return { status: r.status, signal: r.signal, timedOut: r.error?.code === "ETIMEDOUT", stdout: r.stdout ?? "", stderr: r.stderr ?? "" };
}

export const CODE_LANGS = ["c", "cpp", "python", "java"];
const normOut = (s) => collapse(String(s).replace(/\r/g, ""));

// Compile+run one program several ways. Returns { compiled, compileLog, runs: [...], output, consistent, ubsan }.
export function execute(program, lang = "c", stdin = "", opts = {}) {
  if (lang === "python") return executePython(program, stdin);
  if (lang === "java") return executeJava(program, stdin, opts);
  const t = toolchain();
  const cc = lang === "cpp" ? t.gxx : t.gcc;
  const clang = lang === "cpp" ? t.clangxx : t.clang;
  if (!cc) return { unavailable: `No ${lang === "cpp" ? "g++" : "gcc"} found. Install WinLibs (winget) or set QB_TOOLCHAIN.` };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qb-code-"));
  try {
    const src = path.join(dir, "main." + (lang === "cpp" ? "cpp" : "c"));
    fs.writeFileSync(src, program);
    const variants = [
      { name: "gcc -O0", cc, flags: [...STRICT_C, "-O0"] },
      { name: "gcc -O2", cc, flags: [...STRICT_C, "-O2"] },
      ...(clang ? [{ name: "clang ubsan", cc: clang, flags: ["-w", "-O1", ...UBSAN], ubsan: true }] : []),
    ];
    const result = { compiled: true, compileLog: "", warnings: "", runs: [] };
    for (const v of variants) {
      const exe = path.join(dir, sha(v.name, 6) + EXE);
      const c = compile(v.cc, src, exe, v.flags, lang);
      if (!c.ok) {
        if (v.name === "gcc -O0") return { ...result, compiled: false, compileLog: c.log.trim() };
        result.runs.push({ variant: v.name, compileFailed: c.log.trim() });
        continue;
      }
      if (v.name === "gcc -O0" && /warning:/.test(c.log)) result.warnings = c.log.trim();
      result.runs.push({ variant: v.name, ubsan: !!v.ubsan, ...run(exe, stdin) });
    }
    const outs = result.runs.filter((r) => !r.compileFailed).map((r) => normOut(r.stdout));
    result.output = result.runs[0]?.stdout ?? "";
    result.consistent = outs.every((o) => o === outs[0]);
    result.clean = result.runs.every((r) => !r.compileFailed && r.status === 0 && !r.timedOut && !r.signal);
    result.ubsanTripped = result.runs.some((r) => r.ubsan && r.status !== 0);
    result.ubsanAvailable = !!clang;
    return result;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function finish(result) {
  const outs = result.runs.map((r) => normOut(r.stdout));
  result.output = result.runs[0]?.stdout ?? "";
  result.consistent = outs.every((o) => o === outs[0]);
  result.clean = result.runs.every((r) => r.status === 0 && !r.timedOut && !r.signal);
  result.ubsanTripped = false;
  result.ubsanAvailable = false;
  return result;
}

// Python: syntax-check with py_compile (the "compile" step), then run in isolated mode under two
// hash seeds, so output that depends on set/dict-of-str ordering shows up as inconsistent.
function executePython(program, stdin) {
  const py = toolchain()._py;
  if (!py) return { unavailable: "No Python 3 found (tried py -3, python3, python). Install Python 3." };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qb-py-"));
  try {
    const src = path.join(dir, "main.py");
    fs.writeFileSync(src, program);
    const env = { PYTHONIOENCODING: "utf-8", PYTHONUTF8: "1", PYTHONDONTWRITEBYTECODE: "1" };
    const c = spawnSync(py.cmd, [...py.pre, "-I", "-c", "import sys,py_compile; py_compile.compile(sys.argv[1], doraise=True, cfile=sys.argv[1]+'c')", src],
      { encoding: "utf8", timeout: 30000, windowsHide: true, env: { ...process.env, ...env } });
    if (c.status !== 0) return { compiled: false, compileLog: ((c.stderr || "") + (c.stdout || "")).trim(), runs: [] };
    const result = { compiled: true, compileLog: "", warnings: "", runs: [] };
    for (const seed of ["0", "12345"]) {
      const r = run(py.cmd, stdin, [...py.pre, "-I", "-W", "default", src], { ...env, PYTHONHASHSEED: seed });
      result.runs.push({ variant: "python hashseed=" + seed, ...r });
    }
    if (/Warning:/.test(result.runs[0].stderr) && result.runs[0].status === 0) result.warnings = result.runs[0].stderr.trim();
    return finish(result);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Java: the file is named after the public class (Main if none); the class to run is opts.mainClass,
// else the public class, else the class whose body declares main.
function javaClasses(program) {
  const pub = program.match(/public\s+(?:final\s+|abstract\s+)*class\s+(\w+)/)?.[1];
  let main = null;
  const mi = program.search(/static\s+void\s+main\s*\(/);
  if (mi >= 0) {
    const decls = [...program.matchAll(/\bclass\s+(\w+)/g)].filter((m) => m.index < mi);
    main = decls.length ? decls[decls.length - 1][1] : null;
  }
  return { file: pub ?? "Main", main: main ?? pub ?? "Main" };
}
function executeJava(program, stdin, opts = {}) {
  const jv = toolchain()._java;
  if (!jv) return { unavailable: "No JDK found (javac/java). Install a JDK (e.g. winget install EclipseAdoptium.Temurin.17.JDK) or set JAVA_HOME." };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qb-java-"));
  try {
    const names = javaClasses(program);
    const src = path.join(dir, names.file + ".java");
    fs.writeFileSync(src, program);
    const out = path.join(dir, "out");
    const c = spawnSync(jv.javac, ["-encoding", "UTF-8", "-Xlint:all", "-d", out, src], { encoding: "utf8", timeout: 60000, windowsHide: true });
    const log = ((c.stderr || "") + (c.stdout || "")).trim();
    if (c.status !== 0) return { compiled: false, compileLog: log, runs: [] };
    const result = { compiled: true, compileLog: "", warnings: /warning:/.test(log) ? log : "", runs: [] };
    const mainClass = opts.mainClass ?? names.main;
    for (const v of ["java run 1", "java run 2"]) {
      const r = run(jv.java, stdin, ["-Dfile.encoding=UTF-8", "-Dstdout.encoding=UTF-8", "-cp", out, mainClass], null, 15000);
      result.runs.push({ variant: v, ...r });
    }
    return finish(result);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const NON_STANDARD = [
  [/#\s*include\s*<conio\.h>/, "uses <conio.h> (Turbo C only)"],
  [/\bvoid\s+main\s*\(/, "uses void main() (not standard C)"],
  [/\bclrscr\s*\(|\bgetch\s*\(/, "uses clrscr()/getch() (Turbo C only)"],
  [/#\s*include\s*<alloc\.h>|<dos\.h>|<graphics\.h>/, "uses a DOS/Turbo C header"],
];

// Check a candidate item's verify block. Returns findings (same shape as checks.mjs).
export function verifyItem(item, where) {
  const v = item.verify;
  const out = [];
  const err = (check, message, extra) => out.push({ severity: "error", check, where, message, ...extra });
  if (!v) return out;
  const lang = (item.language || "c").toLowerCase();
  if (!CODE_LANGS.includes(lang)) {
    out.push({ severity: "warning", check: "code-unverified", where, message: `Cannot compile ${lang}; check it by hand.` });
    return out;
  }
  if (!collapse(v.program)) return err("verify-shape", "verify.program is empty."), out;
  const code = collapse(item.codeBlock);
  if (code && !collapse(v.program).includes(code))
    err("verify-mismatch", "codeBlock is not part of verify.program, so the shown code is not the code that was tested.");
  if (lang === "c" || lang === "cpp") for (const [re, why] of NON_STANDARD) if (re.test(v.program) || re.test(item.codeBlock ?? "")) err("non-standard-c", `Program ${why}; use standard C.`);

  const r = execute(v.program, lang, v.stdin, { mainClass: v.mainClass });
  if (r.unavailable) return [{ severity: "error", check: "no-compiler", where, message: r.unavailable }];
  const expect = v.expect ?? "runs";

  if (expect === "compile_error") {
    if (r.compiled) err("expected-compile-error", "Question says this code fails to compile, but it compiles.");
    if (v.fixed) {
      const fixed = execute(v.fixed, lang, v.stdin, { mainClass: v.mainClass });
      if (!fixed.compiled) err("fixed-does-not-compile", "verify.fixed (the corrected code) does not compile:\n" + fixed.compileLog.slice(0, 600));
    }
    return out;
  }
  if (!r.compiled) {
    const first = r.compileLog.split("\n").find((l) => /error/.test(l)) ?? "";
    const ub = /sequence-point|uninitialized|div-by-zero|array-bounds/.test(first) ? " (undefined behaviour: not a valid exam question)" : "";
    return err("compile-failed", `Code does not compile${ub}: ${first.replace(/^.*?error:\s*/, "")}\n${r.compileLog.slice(0, 800)}`), out;
  }

  if (expect === "runtime_error") {
    if (lang === "c" || lang === "cpp") return err("verify-shape", 'expect "runtime_error" is for python and java; use "ub" or "runs" for C.'), out;
    const first = r.runs[0];
    if (!first || first.timedOut) err("timeout", "Program did not finish (infinite loop, or waiting for input; set verify.stdin).");
    else if (first.status === 0) err("expected-runtime-error", "Question says this program fails at run time, but it exits normally.");
    else if (v.error && !first.stderr.includes(v.error))
      err("wrong-runtime-error", `verify.error "${v.error}" not in stderr: ${first.stderr.trim().split("\n").slice(-2).join(" | ").slice(0, 300)}`);
    if (v.output !== undefined && normOut(v.output) !== normOut(first?.stdout ?? ""))
      err("wrong-output", `verify.output says "${normOut(v.output)}" but the program prints "${normOut(first?.stdout ?? "")}" before failing.`);
    return out;
  }
  if (expect === "ub") {
    if (lang !== "c" && lang !== "cpp") return err("verify-shape", `expect "ub" is only for C/C++, not ${lang}.`), out;
    if (r.ubsanAvailable && !r.ubsanTripped && r.consistent) err("expected-ub", "Question says this is undefined behaviour, but the sanitizer found none.");
    return out;
  }
  if (r.ubsanTripped) err("undefined-behaviour", "Undefined behaviour detected (sanitizer trapped). The output is not reliable, so it cannot be an exam answer.");
  if (!r.consistent) err("inconsistent-output", lang === "python"
    ? "Output differs between runs with different hash seeds: it depends on set/dict ordering of strings, so it is not a safe exam answer."
    : lang === "java" ? "Output differs between two runs: it is not deterministic." : "Output differs between -O0, -O2 and clang: the code relies on undefined or unspecified behaviour.");
  const first = r.runs[0];
  if (first?.timedOut) err("timeout", "Program did not finish in 4s (infinite loop, or waiting for input; set verify.stdin).");
  else if (first && first.status !== 0) err("runtime-error", `Program exited with status ${first.status}. stderr: ${first.stderr.slice(-400)}` + (lang === "c" || lang === "cpp" ? "" : ' (use expect "runtime_error" if the question is about this error).'));
  if (r.warnings) out.push({ severity: "warning", check: lang === "python" ? "python-warnings" : "compiler-warnings", where, message: "Compiler warnings:\n" + r.warnings.slice(0, 600) });

  const actual = normOut(r.output);
  if (v.output !== undefined && normOut(v.output) !== actual)
    err("wrong-output", `verify.output says "${normOut(v.output)}" but the program prints "${actual}".`);
  // For "what does it print" questions the answer IS the output. For code-complete etc. the answer
  // is a statement, and verify.output (checked above) carries the expected output instead.
  const answerIsOutput = !["code-complete", "code-error", "code-concept"].includes(item.kind);
  if (expect === "output" && !answerIsOutput && v.output === undefined)
    err("verify-shape", `${item.kind} question with expect "output" needs verify.output.`);
  if (expect === "output" && answerIsOutput && Array.isArray(item.options)) {
    if (collapse(item.answer) !== actual)
      err("wrong-answer", `Answer is "${collapse(item.answer)}" but the program actually prints "${actual}".`, { actualOutput: r.output });
    const clash = item.options.filter((o) => collapse(o) !== collapse(item.answer) && normOut(o) === actual);
    if (clash.length) err("distractor-is-correct", `A wrong option equals the real output: "${clash[0]}".`);
  }
  return out;
}

// Audit of existing (legacy) code blocks that look like complete programs: do they at least compile?
export function auditLegacyBlock(item, where) {
  const lang = (item.language || "").toLowerCase();
  if (!["c", "cpp"].includes(lang) || !/\bmain\s*\(/.test(item.codeBlock ?? "")) return []; // legacy audit stays C/C++ only
  if (/\bscanf\s*\(|\bgets\s*\(|\bgetchar\s*\(/.test(item.codeBlock)) return []; // needs input; skip
  const r = execute(item.codeBlock, lang, "");
  if (r.unavailable) return [{ severity: "warning", check: "no-compiler", where, message: r.unavailable }];
  if (!r.compiled) return [{ severity: "warning", check: "legacy-compile-failed", where, message: "Complete program does not compile:\n" + r.compileLog.split("\n").filter((l) => /error/.test(l)).slice(0, 3).join("\n") }];
  if (r.ubsanTripped || !r.consistent) return [{ severity: "warning", check: "legacy-undefined-behaviour", where, message: "Program has undefined behaviour; its output is not a safe exam answer." }];
  return [];
}
