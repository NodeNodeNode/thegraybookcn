// gb:note —— 给译文记一笔「这次更新了什么」，首页的「最近更新」就从这里来。
//
// 用法
//   npm run gb:note reference/hde/packman.md "8.0 起 NuGet 改称 Pack；Packman 界面全面改版"
//   npm run gb:note changelog/8.x.md "新译：vvvv gamma 8.0 / 8.1 发布说明"
//
// 只写 frontmatter 里的两行：content_updated（今天）和 update_note。
//
// 和 gb:touch 是两件事：
//   gb:touch 记的是「账本已对齐上游」—— 上游只改了个错别字也要 touch；
//   gb:note  记的是「读者能看到新东西」—— 只在中文正文有实质变化时才写。
// 整容式同步（上游补 alt 文本、改标题层级）只 touch、不 note，否则首页会被刷屏。
import fs from 'node:fs';
import path from 'node:path';
import matter from '@11ty/gray-matter';
import {DOCS, listMarkdown} from './lib/md.mjs';

const [src, note] = process.argv.slice(2);
if (!src || !note) {
  console.error('用法：npm run gb:note <上游路径> "一句话说明读者会看到什么新东西"');
  process.exit(2);
}
if (note.length > 60) {
  console.error(`说明太长（${note.length} 字）：首页一行放不下，压到 40 字左右`);
  process.exit(2);
}

const file = listMarkdown(DOCS)
  .map((rel) => path.join(DOCS, rel))
  .find((abs) => matter(fs.readFileSync(abs, 'utf8')).data.source_path === src);
if (!file) {
  console.error(`账本里没有 ${src}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const quoted = `'${note.replace(/'/g, "''")}'`; // YAML 单引号字符串：只需把 ' 写成 ''

// 和 gb:touch 一样只动这两行，不用 gray-matter 回写（会重排键序、制造无谓 diff）
let raw = fs.readFileSync(file, 'utf8');
const end = raw.indexOf('\n---', 3);
let fm = raw.slice(0, end);
const body = raw.slice(end);
fm = fm.replace(/^content_updated:.*\n?/m, '').replace(/^update_note:.*\n?/m, '').replace(/\n*$/, '');
fm += `\ncontent_updated: '${today}'\nupdate_note: ${quoted}`;
fs.writeFileSync(file, fm + body);

// 写完立刻读回来，YAML 写坏了当场报，别等构建
const back = matter(fs.readFileSync(file, 'utf8')).data;
if (back.update_note !== note) {
  console.error('写回校验失败：frontmatter 解析出来的说明和输入不一致');
  process.exit(1);
}
console.log(`  ✓ ${path.relative(process.cwd(), file)}\n    ${today}  ${note}`);
