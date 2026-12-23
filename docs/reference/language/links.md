---
title: Links / 连线
slug: /language/links
source_path: reference/language/links.md
source_blob: 29eac4a912d1b65dba6a0ad9d3152167006fa9e2
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 补上三种连线的配图；新增「重新排布连线」一节，附视频
---

[源文档地址](https://thegraybook.vvvv.org/reference/language/links.html)

*Link*（连线）连接两个 *Pin*（针脚），数据顺着它从一个节点流到另一个。连线分三种：

![](https://thegraybook.vvvv.org/images/reference/language/linktypes.png)
普通连线（实线）、引用连线（点线）、Delegate 连线（虚线）

在[类型草图](patches.md#datatype-patches)里连线可以带颜色，颜色表示这条线属于哪个[成员 Operation](operations.md#member-operations)。

![](https://thegraybook.vvvv.org/images/reference/language/yellowsock.png)

连线上出现「黄袜子」是个警告：这条线的来源是可变的，却同时接了不止一个下游节点。具体含义和处理办法，读提示框里的完整说明。

拉线过程中和对已有连线还能做很多操作，见[连线快捷键](/develop-environment/keyboard-shortcuts#links)。

## Rearranging Links / 重新排布连线 {#rearranging-links}

在枢纽（针脚、Pad 等）附近抓住连线，拖到另一个枢纽上松开，就能把它改接过去。

<video width="100%" controls autoPlay muted loop>
  <source src="https://thegraybook.vvvv.org/images/reference/language/links.mp4" type="video/mp4" />
</video>

- 在输出枢纽上，可以一次抓起多条连线。
- 如果有选中的连线，就只移动选中的那些。
- 把连线拖到一个已经接了线的输入上，两条连线会互换。
- 如果你在[设置](../hde/settings.md)里把拖动配置成了「拉一条新连线」，那就按住 `Ctrl` 来执行上面这套操作。
