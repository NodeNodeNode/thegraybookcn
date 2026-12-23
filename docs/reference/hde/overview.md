---
title: Overview / 概览
slug: /develop-environment/overview
source_path: reference/hde/overview.md
source_blob: add0f671fa01ab629319e1deb9f3ebb0870a169d
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 新译：Quad 菜单、文档菜单、文档标签页和关于、设置入口
---

[源文档地址](https://thegraybook.vvvv.org/reference/hde/overview.html)

## The Quad menu / Quad 菜单 {#the-quad-menu}

Quad 菜单汇集了所有全局命令。

![](https://thegraybook.vvvv.org/images/hde/quadmenu.png)

从这里可以快速打开：

- Recent Sketches：最近编辑过的 .vl 文档，方便随手打开
- Documents：当前打开的所有 .vl 文档
- Applications：当前打开的所有主入口
- [导出应用](exporting.md)
- 各种窗口，比如[编辑器扩展](extensions.md)、[文档窗口](documentation.md)和 [Solution Explorer](solution-explorer.md)
- [HelpBrowser](findinghelp.md#help-browser)
- [设置](settings.md)
- 关于对话框，里面有[授权](https://store.vvvv.org/)相关的信息

## The document menu / 文档菜单 {#the-document-menu}

文档菜单汇集了与当前文档相关的所有命令。

![](https://thegraybook.vvvv.org/images/hde/documentmenu.png)

从这里可以快速打开：

- 文档的[引用](packman.md)
- 文档的 [Application 草图](../language/patches.md#application-patch)
- 文档的 [Definitions 草图](../language/patches.md#definitions-patch)
- 保存、重新加载、关闭文档
- 在资源管理器里定位到这个文档

### Last saved with version / 上次保存时的版本 {#last-saved-with-version}

文档菜单最下面显示的是这个文档上次保存时用的 VL 版本。如果文档名前面有个绿色或红色的小图标，说明它保存时用的版本和当前运行的版本不一样。

**绿色**

![](https://thegraybook.vvvv.org/images/hde/gamma-active_document_menu_savedOlder_line.png)

文档名旁边的绿色小图标是个提示：这个文档已经升级到当前运行的版本，一般没什么问题。之所以还要提示，是让你知道：用这个版本保存之后，旧版本再打开它可能会出问题。

**红色**

![](https://thegraybook.vvvv.org/images/hde/gamma-active_document_menu_savedNewer_line.png)

红色图标是个警告：这个文档上次是用更新的版本保存的，所以看起来、用起来可能都和预期不一样。这时可以考虑换个更新的 VL 版本来打开它。

## Document Tabs / 文档标签页 {#document-tabs}

显示所有打开的草图的标题。

![](https://thegraybook.vvvv.org/images/hde/documenttabs.png)

## About / 关于 {#about}

![](https://thegraybook.vvvv.org/images/hde/about-icon.png)

用 <span class="keyseq"><kbd>Shift</kbd><kbd>F1</kbd></span> 打开，包括：

- 关于对话框，里面有
  - vvvv 本身以及所有用到的开源库的版本和授权信息
  - 指向本文档、[版本变更](../../changelog/index.md)和[路线图](../../roadmap/index.md)的链接
- 授权条款，附 [vvvv 授权商店](https://store.vvvv.org)的链接

## Settings / 设置 {#settings}

![](https://thegraybook.vvvv.org/images/hde/settings-icon.png)

用 <span class="keyseq"><kbd>Ctrl</kbd><kbd>F1</kbd></span> 打开，可以快速进入：

- [设置](settings.md)
- [主题](themes.md)
