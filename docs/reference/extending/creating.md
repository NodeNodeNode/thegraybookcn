---
title: Creating a new Pack / 创建新 Pack
slug: /extending/creating
source_path: reference/extending/creating.md
source_blob: 2a88a33662fcfe8e71c98f82ee06f7eb0e8449be
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 节点库改称 Pack；新增 vl.subs.json：让子 Pack 与主 Pack 版本一致
---

[源文档地址](https://thegraybook.vvvv.org/reference/extending/creating.html)

给 vvvv 贡献一组节点，最规整的方式是做一个 Pack，以 [NuGet 包](https://nuget.org)的形式发布。

## Source and binary nugets / 源码 NuGet 与二进制 NuGet {#source-and-binary-nugets}

NuGet 包通常以二进制形式安装。vvvv 在此之上加了「源码 NuGet」：你可以直接引用一个包的源码，就当它已经是二进制 NuGet。要让 vvvv 把一个目录认作源码 NuGet，这个目录得位于某个[包仓库](/extending/contributing#source-package-repositories)路径下，并遵守下面这些约定：

## Innards of a nuget / 一个 NuGet 的内部构造 {#innards-of-a-nuget}

对 vvvv 来说，一个目录里的源码 NuGet 由两个文件定义：

* `<packName>\<packName>.nuspec`
* `<packName>\<packName>.vl`

比如：

```
\VL.Devices.Leap\VL.Devices.Leap.nuspec
\VL.Devices.Leap\VL.Devices.Leap.vl
```

.nuspec 文件用一种简单的文本格式描述一个 NuGet，格式定义见 [Nuspec 参考（英文）](https://learn.microsoft.com/en-us/nuget/reference/nuspec)。

.vl 文件是这个 NuGet 的中心入口，定义了「用了它之后你能得到哪些节点」：所有东西要么打在这个文件里，要么标记为「转发依赖」。

:::note
确保这个包里没有任何 .vl 文件引用 .csproj！那会强制整个包、以及所有依赖它的包变成可编辑的，于是你就失去了[只读 Pack](/language/compilation#read-only-packs)的好处。
:::

要让 NuGet 在 vvvv 里正常工作，你得提供下面这样的结构 —— 当然所有目录都是可选的，只有某个 NuGet 真的用到时才需要：

```text
\lib              // 放托管的 .dll
\runtimes         // 放原生／非托管的 .dll  *
\src              // 放 C# 源码
<packName>.nuspec
<packName>.vl
vl.subs.json      // 列出子 Pack  **
```

\* 见[按架构区分的目录（英文）](https://learn.microsoft.com/en-us/nuget/create-packages/supporting-multiple-target-frameworks#architecture-specific-folders)

\*\* 一个 Pack 可以在 `vl.subs.json` 文件里列出它的子 Pack。Pack 里有这个文件时，vvvv 会确保子 Pack 和主 Pack 用的是同一个版本（比如 VL.CEF 与 VL.CEF.Skia／VL.CEF.Stride）。

## Creating and Publishing a Pack / 创建并发布 Pack {#creating-and-publishing-a-pack}

当你准备好把节点库打成一个 .nupkg 时，有几种做法可选：

* [用 GitHub Actions 这类构建服务](/extending/publishing)
* [`nuget.exe` 命令行（英文）](https://docs.microsoft.com/de-de/nuget/reference/nuget-exe-cli-reference)
* [NuGet Package Explorer 图形界面（英文）](https://learn.microsoft.com/en-us/nuget/create-packages/creating-a-package)
