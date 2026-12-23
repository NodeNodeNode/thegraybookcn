---
title: The language VL / VL 语言
slug: /language/
source_path: reference/language/language.md
source_blob: 1f57c0c4e1dcdb2db7e720e956d0f80b202d5d67
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: '补全「多范式」「类型系统」两节，重译「语言的组成」'
---

[源文档地址](https://thegraybook.vvvv.org/reference/language/language.html)

VL 是 vvvv 所用的语言。下面快速过一遍：

## Language Components / 语言的组成 {#language-components}

* VL 最重要的组成部分是[*Nodes*（节点）](nodes.md)和[连线](links.md)
* 节点和连线都待在一块画布上，这块画布叫作[*Patch*（草图）](patches.md)
* 一个 *VL Document*（VL 文档）里装着一个或多个草图。VL 文档以文件形式存在硬盘上
* 每个草图都可以定义一个或多个 [Operation](operations.md)。在别的草图里，可以把这些 Operation 创建成节点来用
* 草图分两种：一种只是个容器，装着一些彼此独立的 Operation；另一种本身就是一个数据类型。草图是数据类型时，里面的 Operation 可以借助[参数](properties.md)存储或共享数据；在 Operation 里读取、修改参数，靠的是 [Pad](properties.md#pads)
* VL 文档 A 可以引用另一个 VL 文档 B，把 B 里的数据类型和 Operation 当节点来用。这时文件 B 就叫作 A 的 *Dependency*（依赖）
* 草图里还可以有 *Regions*（区块）。区块定义了一个新的计算上下文，而且区块有好几种
* 节点和区块都可以有输入和输出，统称 *Pins*（针脚）
* 往 Operation 里填静态数据，用 [IOBox](ioboxes.md)。IOBox 是一些小编辑器，管数字、文本、颜色……这类基本类型。它也能拿来显示上游连进来的任何东西的当前值
* 连线把数据从输出送到输入。所以 Operation 里数据怎么流、节点按什么顺序执行，都由连线决定

## Multi-Paradigm / 多范式 {#multi-paradigm}

- VL 把数据流、函数式、面向对象编程里大家熟悉的那些概念糅到了一起
- 采用严格求值
- 有区块，也就是可视化的代码块（循环、if、Delegate……）
- 有 *Process nodes*（过程节点），也就是简单的生命周期管理
- 有自适应节点，也就是特设多态

## The Type System / 类型系统 {#the-type-system}

- VL 是静态类型的
- 类型推断全自动，像变魔术一样
- 在语言层面原生支持 *mutable*（可变）和 *immutable*（不可变）数据类型
- 支持 Generics，也就是参数多态（带有界量化）
- 还支持接口，也就是子类型多态
