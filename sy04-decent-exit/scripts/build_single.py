#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/build_single.py
零第三方依赖单文件打包与静态校验脚本（Python 3 标准库）。
将 src/index.html 引用的样式、data/*.js、自动扫描的 modules/*.js 与 src/app/*.js 内联打包为：
  1. 根目录 index.html（供 GitHub Pages 直接部署与本地双击打开）
  2. dist/index.html（打包副本）
并自动执行零外链、前置定稿、4-PL 池、DOM ID、ES5 语法与括号闭合校验。
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_HTML = ROOT / "src" / "index.html"
ROOT_HTML = ROOT / "index.html"
DIST_HTML = ROOT / "dist" / "index.html"
RULES_MD = ROOT / "rules" / "trpg_rules.md"

CSS_ORDER = [
    "src/styles/base.css",
    "src/styles/gate.css",
    "src/styles/dossier.css",
    "src/styles/trpg.css",
    "src/styles/kp.css",
    "src/styles/larp.css",
    "src/styles/map.css",
    "src/styles/mobile.css",
]

DATA_ORDER = [
    "data/world.js",
    "data/characters.js",
    "data/relationships.js",
    "data/incidents.js",
    "data/kp_rules.js",
    "data/city_map.js",
]

APP_ORDER = [
    "src/app/main.js",
    "src/app/gate.js",
    "src/app/dossier.js",
    "src/app/relations.js",
    "src/app/org.js",
    "src/app/trpg.js",
    "src/app/kp_console.js",
    "src/app/ledger.js",
    "src/app/handbook.js",
    "src/app/larp_stage.js",
    "src/app/city_map.js",
]

REQUIRED_DOM_IDS = [
    "gate", "gateTitle", "gateBtn", "app", "brandTitle", "modeSwitch",
    "archiveNavBtn", "mapNavBtn", "kpNavBtn", "larpNavBtn", "clearanceSwitch",
    "handbookBtn", "backGateBtn", "rosterList", "searchInput", "dept",
    "dossier", "orgMap", "relations", "timeline", "outing",
    "cityMap", "kpConsole", "larpStage", "handbook", "hbBody"
]


def discover_modules() -> list:
    mod_dir = ROOT / "modules"
    if not mod_dir.exists():
        return []
    return [f"modules/{p.name}" for p in sorted(mod_dir.glob("*.js"), key=lambda x: x.name)]


def read_utf8(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def check_js_balance(code: str, label: str):
    i, n = 0, len(code)
    st = []
    pairs = {")": "(", "]": "[", "}": "{"}
    line = 1
    while i < n:
        ch = code[i]
        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch == "/" and i + 1 < n and code[i + 1] == "/":
            while i < n and code[i] != "\n":
                i += 1
            continue
        if ch == "/" and i + 1 < n and code[i + 1] == "*":
            i += 2
            while i + 1 < n and not (code[i] == "*" and code[i + 1] == "/"):
                if code[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue
        if ch in ('"', "'", "`"):
            q = ch
            i += 1
            while i < n:
                if code[i] == "\\":
                    i += 2
                    continue
                if code[i] == q:
                    i += 1
                    break
                if code[i] == "\n":
                    line += 1
                i += 1
            continue
        if ch in "([{":
            st.append((ch, line))
        elif ch in ")]}":
            if not st or st[-1][0] != pairs[ch]:
                return f"括号不匹配 ({label}:{line}): 意外的 {ch}"
            st.pop()
        i += 1
    if st:
        return f"括号未闭合 ({label}:{st[-1][1]}): {st[-1][0]}"
    return None


def build() -> tuple:
    template = read_utf8(SRC_HTML)
    module_files = discover_modules()

    css_chunks = [read_utf8(ROOT / p).rstrip("\r\n") for p in CSS_ORDER]
    combined_css = "  <style>\n" + "\n\n".join(css_chunks) + "\n  </style>"

    script_blocks = []
    for p in DATA_ORDER + module_files:
        content = read_utf8(ROOT / p).rstrip("\r\n")
        script_blocks.append("  <script>\n" + content + "\n  </script>")
    app_chunks = [read_utf8(ROOT / p).rstrip("\r\n") for p in APP_ORDER]
    script_blocks.append("  <script>\n" + "\n\n".join(app_chunks) + "\n  </script>")
    combined_scripts = "\n".join(script_blocks)

    link_pattern = re.compile(r'(?:[ \t]*<link\s+rel="stylesheet"\s+href="[^"]+">\s*\r?\n?)+')
    if not link_pattern.search(template):
        raise RuntimeError('未在 src/index.html 中找到 <link rel="stylesheet"> 占位块')
    out = link_pattern.sub(lambda _: combined_css + "\n", template, count=1)

    script_pattern = re.compile(r'(?:[ \t]*<script\s+src="[^"]+"></script>\s*\r?\n?)+')
    if not script_pattern.search(out):
        raise RuntimeError('未在 src/index.html 中找到 <script src="..."> 占位块')
    out = script_pattern.sub(lambda _: combined_scripts + "\n", out, count=1)

    ROOT_HTML.write_text(out, encoding="utf-8")
    DIST_HTML.parent.mkdir(parents=True, exist_ok=True)
    DIST_HTML.write_text(out, encoding="utf-8")
    return out, module_files


def verify(dist_text: str, module_files: list) -> int:
    errors = []

    if re.search(r'<link\s+rel="stylesheet"', dist_text):
        errors.append('单文件产物仍残留外部 <link rel="stylesheet">')
    if re.search(r'<script\s+src=', dist_text):
        errors.append('单文件产物仍残留外部 <script src=...>')
    ext_urls = [u for u in re.findall(r'https?://[^\s\'"<>)]+', dist_text) if u != "http://www.w3.org/2000/svg"]
    if ext_urls:
        errors.append(f"检测到外部链接: {ext_urls[:3]}")
    if "fetch(" in dist_text or 'type="module"' in dist_text:
        errors.append("检测到 fetch() 或 ES Module，违反离线零依赖约束")

    for lit in ["安序综合托管服务有限公司", "AXCS", "AnXu Custody & Services", "沉余处理处", "SY-04", "俞sir"]:
        if lit not in dist_text:
            errors.append(f"缺少前置定稿关键文案: {lit}")

    playable_true = re.findall(r'id:\s*"(SY04-\d+)"[\s\S]{0,400}?playable:\s*true', dist_text)
    if playable_true != ["SY04-01", "SY04-02", "SY04-03", "SY04-04"]:
        errors.append(f"可选 PL 池异常，期望 4 人，实际 {playable_true}")

    for dom_id in REQUIRED_DOM_IDS:
        if not re.search(rf'\bid=["\']{re.escape(dom_id)}["\']', dist_text):
            errors.append(f"缺少关键 DOM ID: #{dom_id}")

    if not RULES_MD.exists():
        errors.append(f"缺少规则书文件: {RULES_MD}")
    for req_mod in ["modules/G-01.js", "modules/R-01.js", "modules/larp_R04.js"]:
        if req_mod not in module_files:
            errors.append(f"缺少核心模组文件: {req_mod}")

    for rel in DATA_ORDER + module_files + APP_ORDER:
        txt = read_utf8(ROOT / rel)
        bal_err = check_js_balance(txt, rel)
        if bal_err:
            errors.append(bal_err)
        for lineno, line in enumerate(txt.splitlines(), 1):
            stripped = line.strip()
            if stripped.startswith("//") or stripped.startswith("*"):
                continue
            if re.search(r'\b(const|let)\s+[A-Za-z_$]', stripped):
                errors.append(f"ES5 检查失败 ({rel}:{lineno}): 发现 let/const")
            if "=>" in stripped and '"' not in stripped and "'" not in stripped:
                errors.append(f"ES5 检查失败 ({rel}:{lineno}): 发现箭头函数 =>")
            if "`" in stripped and '"' not in stripped and "'" not in stripped:
                errors.append(f"ES5 检查失败 ({rel}:{lineno}): 发现模板字符串反引号")

    if errors:
        print("[FAIL] 打包静态校验未通过:")
        for e in errors:
            print("  -", e)
        return 1

    size_kb = ROOT_HTML.stat().st_size / 1024.0
    print(f"[PASS] 已生成根目录 index.html 与 dist/index.html ({size_kb:.1f} KB)")
    print(f"[PASS] 已内联模组: {', '.join(module_files)}")
    print("[PASS] 零外链 / 前置定稿 / 4-PL 池 / DOM ID / ES5 / 括号闭合校验全部通过")
    return 0


if __name__ == "__main__":
    dist_content, mods = build()
    sys.exit(verify(dist_content, mods))
