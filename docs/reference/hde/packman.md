---
title: Packman
slug: /develop-environment/packman
source_path: reference/hde/packman.md
source_blob: f7b1058aafe843fde56718525de9a0d081e579a0
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 8.0 起改称 Pack；Files 区新增两个开关；内置 Pack 改为锁定
---

[源文档地址](https://thegraybook.vvvv.org/reference/hde/packman.html)

Packman 管两件事：

- **管理引用**：引用的 Pack、文件（.vl、.dll、.csproj）和 .NET Framework 程序集
- **浏览 Pack**：VL 和 NuGet 的 **Pack** 就是一组 .vl 和 .dll 文件，点一下就能装上并引用，然后就能用这个 Pack 提供的所有节点

## Managing References / 管理引用 {#managing-references}

这里能看到所有引用的 Pack、文件和 .NET Framework 程序集。

### Packs {#packs}

![](https://thegraybook.vvvv.org/images/reference/hde/addpacks.png)

点 Packs 区里的 `Add...` 按钮，会切到 [Pack 浏览器](#browsing-packs)，在那里添加 Pack。

### Files / 文件 {#files}

![](https://thegraybook.vvvv.org/images/reference/hde/addfiles.png)

点 Files 区里的 `Add...` 按钮，可以添加这几类引用：

- 现有文件（.vl 文档、.csproj 文件、.dll 文件）
- 新建 VL 文档
- 新建 C# 文件
- .NET Framework 程序集

进阶用法：每个文件引用旁边都有 `...` 菜单，可以在里面设两个开关：

- Forward：打开后，引用了当前文档的其他文档也能看到这个文件里的节点
- Allow access：打开后，即使这个文件的节点没有被 Forward，也照样可见

### .NET Framework Assemblies / .NET Framework 程序集 {#net-framework-assemblies}

如果要引用某个 .NET Framework 里的程序集，请始终直接引用它，不要用同名的 .NET NuGet 来引用。

### Node Factories / 节点工厂 {#node-factories}

如果某个引用的 Pack 或文件带有 *Node Factory*（节点工厂），它还会出现在 “Node Factories” 区里。每个节点工厂都可以选：

- Add/Remove：在当前文档里显示或隐藏这个节点工厂的节点
- Forward：在引用了当前文档的其他文档里显示或隐藏这个节点工厂的节点

## Browsing packs / 浏览 Pack {#browsing-packs}

![](https://thegraybook.vvvv.org/images/reference/hde/packman.png)

日常使用需要知道的其实不多：

- 按 `Ctrl` `+` `F3` 打开 Packman
- 切到 “Browse Packs” 标签页
- 找到你想用的 Pack
- 点蓝色的 “Add” 按钮，下载并把它引用到当前文档
- 完成

之后你保存这个 vl 文档、在另一台电脑上打开时，vvvv 会自动把所有被引用的 Pack 下载下来。

Pack 下载到哪里去了？好消息是：**你不用管**（在系统的某个 NuGet 缓存里）。

入门知道这些基本就够了。

## Updates / 更新 {#updates}

接下来你可能遇到的情况是：你引用的某个 Pack 发布了新版本。Packman 会这样提示你：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-update-avail.png)

想更新的话，从下拉框里选新版本即可：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-updating.png)

vvvv 会下载并引用这个新版本，同时要求你重启：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-restart.png)

之所以必须重启，是因为 **vvvv 无法在运行时替换一个 Pack 的版本** —— 只有重启才能确保新选的版本被加载。你可以放心点那个 “Restart vvvv” 按钮，vvvv 会以你原先的状态重新打开，只不过加载的是新的引用。

## Version mismatches / 版本不匹配 {#version-mismatches}

如果你选定的版本和当前实际加载的版本不一致，被引用的 Pack 上就会出现版本不匹配的警告。

![](https://thegraybook.vvvv.org/images/reference/hde/packman-version-miss.png)

几种情形会导致它：

- 如果你刚改过某个 Pack 的版本就看到这个警告，那需要重启才能确保新版本被加载（见上文）
- 如果你的多个文档各自明确引用了同一个 Pack 的不同版本，你得理一理，为整个项目定下一个版本（见下面的「不指定具体版本」）
- 如果警告出现在带 “Built-In” 标签的 Pack 上，你需要先理解这类 Pack 的角色，继续往下看

## Locked packs / 锁定的 Pack {#locked-packs}

vvvv 自带一批它自己运行所必需的 Pack。在关于对话框（<span class="keyseq"><kbd>Shift</kbd><kbd>F1</kbd></span>）里能看到它们，按开源许可证分类列出。

**这些 Pack 的具体版本由 vvvv 的版本决定，无法更改。**

如果你和其中某个 Pack 版本不匹配，那你没得选。这种情况下唯一的办法是选「不指定具体版本」，继续看：

## Reference no specific version / 不指定具体版本 {#reference-no-specific-version}

为了减少与内置 Pack 之间的版本不匹配警告、也为了在多个文档之间管理 Pack 版本，有一个特别的功能：引用某个 Pack 时，你可以选择「不使用具体版本」。这意味着你把「究竟加载哪个版本」这个决定交出去了。

![](https://thegraybook.vvvv.org/images/reference/hde/packman-noversion.png)

对于带 “Built-In” 标签的 Pack，这个选项本来就是默认的 —— 因为它们的版本早已替你决定好了。

## Central Version Management / 集中管理版本 {#central-version-management}

见[项目配置](../best-practice/project-setup.md)。

## Preferred version of a pack / Pack 的首选版本 {#preferred-version-of-a-pack}

你可能会问：从 NodeBrowser 直接添加引用、不指定版本时，拿到的到底是哪个版本？答案是 vvvv 对每个 Pack 都有一个「首选版本」的判断，计算方式是：

- 先假定是这个 Pack 的最新稳定版
- 查阅 [package-constraints](https://github.com/vvvv/PublicContent/blob/master/package-constraints.txt) 文件，看这个 Pack 对当前运行的 vvvv 版本有没有已知限制
- 最终取「未被 package-constraints 限制的、最新的稳定版」

这个信息在每个 Pack 的版本下拉框里也是可见的。如果 vvvv 知道某个版本与当前运行的实例不兼容，你会看到「禁止」图标 —— 意思是那些版本在当前 vvvv 版本下用不了。

![](https://thegraybook.vvvv.org/images/reference/hde/packman-preferred.png)

要记得：**package-constraints 文件是由和你一样的人手工维护的**，所以它的准确程度，取决于社区维护得怎么样。

## Custom NuGet sources / 自定义 NuGet 源 {#custom-nuget-sources}

见[项目配置](../best-practice/project-setup.md)。

## Vulnerable packs / 有漏洞的 Pack {#vulnerable-packs}

nuget.org（vvvv 默认的包仓库）维护着一份清单，列出带有[已知漏洞](https://learn.microsoft.com/en-us/nuget/api/vulnerability-info)的 Pack。

安装 Pack 时 vvvv 会对照这份清单，如果你选的版本有漏洞，它会告诉你。加 Pack 的时候留意一下 [Log](debugging-log.md)，注意这类警告：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-vulnerables.png)

## Favorites / 收藏 {#favorites}

可用的 Pack 数量庞大，但你多半会发现自己常用的就那么几个。为了让它们更好找，我们加了收藏功能。你可以在 Packman 或 HelpBrowser 里给 Pack 加星：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-fav.png)

然后在 Packman 的单独列表里、以及 NodeBrowser 里都能快速找到它们：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-fav2.png)

一点提醒：如果你在 8.0 之前用过 HelpBrowser 里的收藏，那些不会自动迁移到新系统。

## Support developers / 支持开发者 {#support-developers}

请特别留意这个列表：

![](https://thegraybook.vvvv.org/images/reference/hde/packman-support.png)

Pack 不是凭空冒出来的，是和你一样的 patcher 做出来、维护着的。**某个 Pack 帮到了你，就去支持它的作者。**
