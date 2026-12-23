#!/usr/bin/env python3
"""检查中英文之间有没有空格（TRANSLATION-STYLE §10）。

用法：
  python3 .claude/skills/graybook-translate/scripts/check-spacing.py docs/reference/hde/packman.md [更多文件…]
  python3 .claude/skills/graybook-translate/scripts/check-spacing.py --fix docs/…   # 直接补上空格

只看正文：跳过 frontmatter 以外的代码块、行内代码、链接地址、HTML 标签和注释、{#锚点}。
汉字紧挨拉丁字母或数字（任一方向）就报。全角标点两侧本来就不加空格，不报。
"""
import re, sys

CJK = '㐀-䶿一-鿿'
PAIR = re.compile(f'([{CJK}])([A-Za-z0-9`])|([A-Za-z0-9])([{CJK}])')
# 需要原样跳过的片段：行内代码、链接/图片地址、HTML 标签与注释、显式锚点、裸 URL
SKIP = re.compile(r'`[^`]*`|\]\([^)]*\)|<!--.*?-->|<[^>]+>|\{#[^}]*\}|https?://\S+')


def fix_line(line):
    out, pos = [], 0
    for m in SKIP.finditer(line):
        out.append(('t', line[pos:m.start()])); out.append(('s', m.group(0))); pos = m.end()
    out.append(('t', line[pos:]))
    sep = lambda m: (m.group(1) + ' ' + m.group(2)) if m.group(1) else (m.group(3) + ' ' + m.group(4))
    text = ''
    for kind, seg in out:
        if kind == 't':
            seg = PAIR.sub(sep, PAIR.sub(sep, seg))  # 跑两遍：相邻的两处会重叠，一遍只补得上一处
        elif seg.startswith('`') and text and re.match(f'[{CJK}]', text[-1]):
            seg = ' ' + seg  # 汉字`code`
        text += seg
    return re.sub(f'(`[^`]+`)([{CJK}])', r'\1 \2', text)  # `code`汉字


def check(path, fix):
    lines = open(path, encoding='utf-8').read().split('\n')
    in_code = False
    fm = lines[0].strip() == '---'
    hits = 0
    for i, line in enumerate(lines):
        if fm:
            if i > 0 and line.strip() == '---':
                fm = False
            elif not line.startswith('title:'):
                continue
        if line.lstrip().startswith('```'):
            in_code = not in_code
            continue
        if in_code:
            continue
        new = fix_line(line)
        if new != line:
            hits += 1
            if fix:
                lines[i] = new
            else:
                print(f'{path}:{i + 1}: {line.strip()[:90]}')
    if fix and hits:
        open(path, 'w', encoding='utf-8').write('\n'.join(lines))
        print(f'{path}: 补了 {hits} 行')
    return hits


if __name__ == '__main__':
    args = sys.argv[1:]
    fix = '--fix' in args
    files = [a for a in args if a != '--fix']
    if not files:
        print(__doc__); sys.exit(2)
    total = sum(check(f, fix) for f in files)
    if not fix:
        print(f'\n{total} 行缺空格' if total else '中英文空格：没问题')
    sys.exit(1 if total and not fix else 0)
