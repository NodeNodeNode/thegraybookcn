// 首页「最近更新」的数据源。
//
// 构建时扫一遍 docs/ 的 frontmatter，把带 content_updated 的页面交给首页（setGlobalData）。
// 这两个字段由 npm run gb:note 写入，只在中文正文有实质变化时才写 —— 见 scripts/gb-note.mjs。
//
// 为什么不直接用 last_synced 或 git 提交时间：上游一次整容（补 alt 文本、改标题层级）
// 会让几十页同时 touch，首页就被刷屏了；我们要列的是「读者能看到新东西」的页面。
const fs = require('node:fs');
const path = require('node:path');

function collect(dir, out = []) {
  for (const ent of fs.readdirSync(dir, {withFileTypes: true})) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) collect(abs, out);
    else if (/\.mdx?$/.test(ent.name)) out.push(abs);
  }
  return out;
}

module.exports = function recentUpdates(context) {
  return {
    name: 'recent-updates',
    async loadContent() {
      // 与 scripts/ 下的 gb:* 工具用同一个解析器（Docusaurus 自带的依赖）
      const matter = require('@11ty/gray-matter');
      const docsDir = path.join(context.siteDir, 'docs');
      const items = [];
      for (const file of collect(docsDir)) {
        const {data} = matter(fs.readFileSync(file, 'utf8'));
        if (!data.content_updated) continue;
        if (!data.slug || !data.update_note) {
          throw new Error(`${path.relative(context.siteDir, file)}：有 content_updated 却缺 slug 或 update_note`);
        }
        // YAML 会把不加引号的日期解析成 Date，这里统一回字符串
        const date =
          data.content_updated instanceof Date
            ? data.content_updated.toISOString().slice(0, 10)
            : String(data.content_updated);
        const [en, zh] = String(data.title ?? '').split(' / ');
        items.push({date, slug: data.slug, zh: zh ?? en, en: zh ? en : undefined, note: String(data.update_note)});
      }
      items.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
      return items;
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({items: content});
    },
  };
};
