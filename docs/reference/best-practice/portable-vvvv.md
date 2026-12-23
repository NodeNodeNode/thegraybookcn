---
title: Portable vvvv / 便携版 vvvv
slug: /best-practice/portable-vvvv
source_path: reference/best-practice/portable-vvvv.md
source_blob: 459183b29d7874245ea2445d3dd15ff86c72c42f
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 新译：不用安装器跑 vvvv 要准备什么、会少掉什么
---

[源文档地址](https://thegraybook.vvvv.org/reference/best-practice/portable-vvvv.html)

vvvv 算不上完全的[便携应用（英文）](https://en.wikipedia.org/wiki/Portable_application)，但也相当接近了。要跑起来，硬性前提只有一个：

- vvvv 8.x：[.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0)
- vvvv 7.x：[.NET 8 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/8.0)

**视情况而定**：取决于你要用哪些 [Pack](https://vvvv.org/packs)，可能还得装别的依赖，比如：

- 用到 VL.Stride.Windows 里的任何节点，就得装 [Microsoft Visual C++ Redistributables](https://aka.ms/vs/17/release/vc_redist.x64.exe)

某个 Pack 具体需要哪些依赖，应该写在它的 readme 里。

:::note
这样跑 vvvv，安装器替你做的下面几件事也就都没了：

- 关联文件类型
- 确保 vvvv 跑在性能更好的那块 GPU 上
- 给 vvvv 安装文件夹加 Windows Defender 排除项
:::
