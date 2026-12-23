# 三种活儿怎么走

## 目录
- A. 新译一整页
- B. 增量跟进上游（单页）
- C. 批量同步上游（一整轮）
- D. 润色、去翻译腔
- E. 改一个术语的译法（全站）
- F. 修老译文（status: partial，或读着明显不对的老稿）

---

## A. 新译一整页

1. 确认值得翻：上游有正文，并且挂在上游某个 `toc.md` 里（`gb:status` 会把导航外的页面单列，那些不翻）。
2. frontmatter 照同目录兄弟页抄，字段只能有白名单里这些：
   ```yaml
   ---
   title: English Title / 中文标题
   slug: /按 scripts/slug-map.json 的规则推
   source_path: reference/…/xxx.md
   source_blob: <git -C .upstream rev-parse HEAD:<path>>
   status: translated
   last_synced: 'YYYY-MM-DD'
   ---
   ```
   正文第一行：`[源文档地址](https://thegraybook.vvvv.org/<path>.html)`。
3. 正文从 `##` 起（h1 交给 `title`）。上游 `####` 并入 `###`，不跳级。每个标题钉 `{#上游英文 slug}`。
4. 图片用绝对 URL `https://thegraybook.vvvv.org/images/…`，新图逐个 `curl -sI` 确认 200。
5. 站内链接用相对 `.md` 路径；目标页还没译 → 链上游 `.html`，链接文字后加「（英文）」。
6. 上游的 `> [!NOTE]` → `:::note`，`<center>图注</center>` → 图片下一行的中文图注。
7. 走 SKILL.md 的三遍稿 + 机器把关 + 记账。新页要补 `sidebar-labels.json`、跑 `gb:gen-sidebar`，并 `gb:note … "新译：…"`。
8. 把站内其他页指向这页的「（英文）」链接批量改成站内链接：`grep -rn "<path>.html" docs`。

## B. 增量跟进上游（单页）

```bash
npm run gb:upstream          # 先更新上游副本
npm run gb:diff <上游路径>   # 看自我们翻译以来上游动了什么
```

**先判类，再动手。** 「规模 +N −M 行」是最快的分流依据：

| 上游改了什么 | 怎么处理 |
|---|---|
| 错别字、标点、补 alt 文本、图注挪进图片 title、http→https、标题层级调整（而我们的相对层级本就对） | 译文多半不用动。核一眼就 `gb:touch`，**不** `gb:note` |
| 加了一两句、一个列表项 | 增量补译，别重翻整页 |
| 加了一整节 | 补那一节；新标题的锚点钉上游值 |
| 改了标题文字 | 锚点**跟着上游改**（钉的是上游现值），然后 `grep -rn "#旧锚点" docs` 把站内链接一起改；上游自己没跟着改的链接记进 `scripts/upstream-anchor-fixes.json` |
| 整页重写 | 整页重译，走 A |
| 页面被删 | 我们也删；登记 `translation/retired-pages.json`（旧网址会跳到接手页）；从 `sidebar-labels.json`、`scripts/slug-map.json` 删条目；指向它的链接改指接手页 |

坑：
- **`gb:diff` 说「在上游历史里找不到我们记录的那个版本」**：多半是上次从上游的发布分支（如 `release-8.0`）同步的。用 `git -C .upstream log --all` 找到含那个 blob 的提交当基准，手动 `git -C .upstream diff <基准>..HEAD -- <path>`。
- **没真正跟进就别 `gb:touch`** —— 那等于把这次漂移永久抹掉。
- 上游的标题层级常常自相矛盾（比如 `### New` 和 `#### Changes` 并列），我们保持语义正确的那套，不照抄错误。

## C. 批量同步上游（一整轮）

1. `npm run gb:upstream && npm run gb:status`，再 `npm run gb:diff > 某临时文件`。
2. 把过期页分成两堆：**只被整容提交动过的**（只 touch）和**有实质改动的**。看 diff 里列的 commit 标题就能分，整容提交通常叫 cosmetics / llm friendly / fix images 之类。
3. 先定这一轮的**新术语**（上游改名最要命，比如 2026-11 的 NuGet → pack）。术语没定就开工，几个人会译出几套说法。拿不准的问 RED。
4. 实质改动按章分给子代理并行翻。给每个子代理的说明里写清楚：
   - 读本 skill 的 SKILL.md 和这份 workflow.md；
   - 只改分给它的文件；**不碰共享文件**（`terms.yml`、`sidebar-labels.json`、`sidebars.js`、`TERMINOLOGY.md`、`search-dict.txt`、`upstream-anchor-fixes.json`），新术语、标签、锚点修正写进报告，由主会话统一落地；
   - **不跑 `npm run build`**（多人同时跑会踩坏 `.docusaurus` 缓存），由主会话最后统一构建；
   - 不 commit、不切分支。
5. 主会话收报告：落地术语与标签，统一术语分歧（两个代理对同一个词译法不同时，选一个，全站改齐），再 `gb:gen-sidebar`、`gb:terms-doc`、`gb:gen-searchdict`，跑全部门槛，构建。
6. 提交分两类：工具/机制改动一个提交，内容同步一个提交。提交说明写清这一轮上游发生了什么、术语决定、删了哪些页。

## D. 润色、去翻译腔

- `npm run gb:prose-smell` 按「它」密度排序，先看最重的。
- 对照 `style-quickref.md` 的去翻译腔六条改。
- 改完跑 `npm run gb:check-rewrite`：它断言只动了散文 —— 锚点、链接、代码块、列表条目数、标题层级一个都不许变。
- 润色不 `gb:touch`（上游没变），一般也不 `gb:note`。

## E. 改一个术语的译法（全站）

1. 先统计影响面：`grep -rno "旧译法" docs | wc -l`，连同几个上下文例子给 RED 看，**拿到拍板再动**。
2. 改 `terms.yml`：新状态、旧译法进 `forbid`（这样检查器以后会拦住回潮）、`note` 写理由和日期。
3. 全站替换时注意：
   - 括注收掉：`*Patch Explorer*（草图浏览器）` → `*Patch Explorer*`；
   - 替换后补中英文空格（`check-spacing.py --fix`）；
   - 「English / 中文」标题里中文半边若只剩同一个英文词，整个标题只留英文；
   - 普通词要人工挑：比如「日志」只在指 Log 窗口时才改成 Log，「记日志」不改；
   - 显式锚点 `{#…}` 绝不能被替换动到。
4. 同步改 `sidebar-labels.json` 里的标签，跑 `gb:gen-sidebar`、`gb:terms-doc`、`gb:gen-searchdict`。
5. 风格指南、ARCHITECTURE 里如果有用旧译法举的例子，一起改掉，免得文档自相矛盾。

## F. 修老译文（status: partial，或读着明显不对的老稿）

站里有少数早年译的页面，排版、术语、甚至意思都有问题（比如把 IOBox 译成「容器」）。

1. **先验 blob**：frontmatter 的 `source_blob` 和 `git -C .upstream rev-parse HEAD:<path>` 一样，说明上游没变，问题全在译文本身。
2. **整页重译，不要在老稿上修补**（见 `ARCHITECTURE.md` §6.9）：老稿往往漏句、丢链接、改了标题结构，修补会把这些错带下来。重译时照 A 的结构要求来，老稿只当参考。
3. 交稿时把**老稿里的误译**逐条列给 RED（原文 → 老译 → 新译），让他知道这次不只是排版修整。
4. `status` 改成 `translated`；上游没变就不用 `gb:touch`；内容有实质改善则 `gb:note`。
