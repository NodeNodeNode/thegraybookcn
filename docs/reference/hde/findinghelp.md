---
title: Finding Help / 寻求帮助
slug: /develop-environment/finding-help
source_path: reference/hde/findinghelp.md
source_blob: c0beda4b020fbbd5aaf17703887abcafcaf52a16
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 新增「下载 Pack」：在 HelpBrowser 里一键下载 Pack 看帮助
---

## Help Browser {#help-browser}

草图里没选中任何节点时按 <span class="keyseq"><kbd>F1</kbd></span>，HelpBrowser 就打开了。也可以从主菜单点 `Help Browser`。到 `Learn` 一栏，可以在所有已安装的 Pack 里搜索帮助内容 —— 搜到的条目会带你去帮助草图、视频或者文档：

![](https://thegraybook.vvvv.org/images/hde/helpbrowser-learn.png)

### Downloading packs / 下载 Pack {#downloading-packs}

在 HelpBrowser 里搜索时，它还会找可能和搜索词对得上的 Pack，列在最底下一个叫 “More Packs” 的单独区域里。在这里找到合适的，点一下就能下载这个 Pack，马上看它的帮助。

![](https://thegraybook.vvvv.org/images/reference/hde/packman-helpbrowser.png)

在这里下载的 Pack 只是放到了本地、可以离线浏览它的帮助草图，**还没有被你的任何文档引用！**

你可能会好奇：HelpBrowser 到底显示哪些 Pack 的内容，又是哪个版本的？

- 如果某个 Pack 已经加载了某个具体版本，HelpBrowser 显示的就是那个版本的帮助内容
- 否则，HelpBrowser 显示这个 Pack [首选版本](packman.md#preferred-version-of-a-pack)的内容 —— 但前提是这个版本已经在你的系统上了（也就是你以前引用过或下载过）

## Help Patches / 帮助草图 {#help-patches}

选中一个节点按 <span class="keyseq"><kbd>F1</kbd></span>，打开它的帮助草图。如果这个节点有帮助草图，草图会打开，并用一个气泡标出你关心的那个节点。

![](https://thegraybook.vvvv.org/images/hde/helpflags-7a40e.png)
气泡指出这份帮助草图是为哪个节点打开的

点这个气泡会打开 HelpBrowser，显示节点信息。

如果这个节点没有帮助草图，节点旁边会弹出一个气泡告诉你这件事。这时仍然可以点气泡，看它的节点信息。

![](https://thegraybook.vvvv.org/images/hde/findinghelp-62394.png)
气泡表示这个节点没有帮助草图

## Node Info / 节点信息 {#node-info}

每个选中的节点都有节点信息。除了节点本身的说明，它还会列出用到这个节点的草图。点列表里的条目就能打开这些草图。

![](https://thegraybook.vvvv.org/images/hde/findinghelp-dd8fd.png)

## Forum / 论坛 {#forum}

到[论坛](https://forum.vvvv.org)去，开发者和全球社区都在那儿，欢迎发问。

## Chat / 聊天 {#chat}

在[聊天室](https://matrix.to/#/#vvvv:matrix.org)跟开发者和其他 vvvv 用户交流。
