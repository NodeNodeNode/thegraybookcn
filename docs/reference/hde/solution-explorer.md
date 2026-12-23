---
title: Solution Explorer
slug: /develop-environment/solution-explorer
source_path: reference/hde/solution-explorer.md
source_blob: 50aebab806c639d485819008dbe773146cd708b7
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 整页改写：三个视图，新增 .NET 依赖视图（Ctrl+U）
---

[源文档地址](https://thegraybook.vvvv.org/reference/hde/solution-explorer.html)

Solution Explorer 提供 3 个视图，帮你在代码库和它的依赖之间导航：

- **All Documents**：包括被隐式打开的文档
- **Open Documents**：只有你明确打开的文档
- **.NET Dependencies**：当前文档引用的 .NET DLL 列表

## Documents / 文档 {#documents}

用快捷键 <span class="keyseq"><kbd>Ctrl</kbd><kbd>J</kbd></span> 打开这个视图。它用树状图列出文档里的目录、定义，以及它们在哪里被用到。

下面的例子里，当前文档有一个叫 `Particle` 的 Record，带 3 个 Operation：`Create`、`GetCircle` 和 `Update`。最下面还能看到，文档的 `Application` 用到了 `Particle`。

![](https://thegraybook.vvvv.org/images/reference/hde/solution-explorer-open-docs.png)

双击树里的条目，编辑器就会跳到对应的位置。

## .NET Dependencies / .NET 依赖 {#net-dependencies}

用快捷键 <span class="keyseq"><kbd>Ctrl</kbd><kbd>U</kbd></span> 打开这个视图。它列出当前文档引用的所有 .NET DLL，可以逐个浏览。

下面的例子里，文档引用了 3 个 DLL。展开树就能看到每个 DLL 的命名空间、类型、属性和 Operation。

![](https://thegraybook.vvvv.org/images/reference/hde/solution-explorer-net-dependencies.png)

### Forwarding / 转发 {#forwarding}

做类型转发时，这个视图尤其好用，见[转发 .NET 库](../extending/forwarding.md)。
