# 术语对照表

<!-- 本文件由 `npm run gb:terms-doc` 从 translation/terms.yml 生成，不要手改。 -->

唯一真源是 [`translation/terms.yml`](translation/terms.yml)。改术语请改那份，然后重新生成本文。

翻译时不需要通读本表 —— `gb:termcard` 会针对当前页面生成一份不超过 30 条的术语卡。
本表用于查阅与审校。

共 81 条，其中待拍板 0 条。


| 英文 | 中文 | 状态 | 规则 | 说明 |
|---|---|---|---|---|
| `patch` | 草图 | 已拍板 | 禁用：图档；禁止裸用英文；首次出现用双语并列 | 现有译文里 34 处「草图」、4 处「图档」、18 处裸用 patch。取多数派，且 「类型草图 / 文档草图」这套搭配已经长出来了。2026-08-11 由 RED 拍板。 |
| `node` | 节点 | 已拍板 | 首次出现用双语并列 | — |
| `link` | 连线 | 已拍板 | — | 指节点之间的连接。不要译成「链接」，那是 hyperlink。 |
| `pin` | 针脚 | 已拍板 | 禁用：阵脚；首次出现用双语并列 | 「阵脚」是 the_nodebrowser 那页的手误，已列入 forbid 防止复发。 |
| `IOBox` | （保留 IOBox / IOBoxes） | 保留英文 | 禁用：输入输出盒子、输入输出盒、输入输出框 | 保留英文，正文、标题一律写 IOBox，不加中文括注。 2026-12-23 RED 指出「输入输出盒子」读着很怪，删掉了原先允许的首次括注。 这是 vvvv 社区口语里的固定说法，译成中文反而增加理解成本。 |
| `pad` | （保留 Pad / Pads） | 保留英文 | 禁用：数据板 | 保留英文。2026-08-13 由 RED 拍板，推翻 8-12 那次「数据板」的决定。 推翻的直接理由是当初那条决策自己写着「与 IOBox 本质相同」，而 IOBox 保留英文的 理由是「社区口语固定说法，译成中文反而增加理解成本」—— 同一条理由对 Pad 完全成立， 当时却把它译了，这本身就不自洽。 「数据板」翻的是「板子」这个视觉比喻，没有传达「这是个变量」。 Pad 在 VL 里本质就是变量（草图里是字段，Operation 里是局部变量）， 所以 properties 页首次出现处补了一句「Pad 就是草图里的变量」作为心智模型。 「数据板」已列入 forbid，防止回潮。 |
| `region` | 区块 | 已拍板 | 首次出现用双语并列 | — |
| `operation` | （保留 Operation / Operations） | 保留英文 | 禁用：运算器、操作器 | 保留英文。2026-08-13 由 RED 拍板，推翻 8-11 沿用下来的「运算器」。 原译者在 language/operations.md 里专门写过 :::note 论证这个选择 （「Operations 可以翻译成运算器，操作器等等……这里先采用运算器」）， 当时的取舍是认真的，这里记一笔。 推翻的理由有两条：一、中文《计算机组成原理》里「运算器」就是 ALU （算术逻辑单元），CPU = 运算器 + 控制器 —— 对科班读者是明确的撞词； 二、「-器」是设备后缀，而 Operation 是一段可调用的逻辑，不是设备。 与 spread / delegate / generic / aspect 同一策略，界面上写的也是 Operation。 「运算器」「操作器」均已列入 forbid。 |
| `static operation` | 静态 Operation | 已拍板 | 禁用：静态运算器 | — |
| `member operation` | 成员 Operation | 已拍板 | 禁用：成员运算器 | — |
| `process node` | 过程节点 | 已拍板 | 首次出现用双语并列 | — |
| `datatype patch` | 类型草图 | 已拍板 | — | — |
| `document patch` | 文档草图 | 已拍板 | — | — |
| `VL document` | VL 文档 | 已拍板 | 首次出现用双语并列 | 按仓库既有事实定：现有译文 15 处「VL 文档」，另有 2 处无空格的「VL文档」（老 partial 页里的， 已随重译修掉）。指保存在硬盘上的 .vl 文件，一份文档可装多张草图。2026-12-23 补译 reference/language/language.md 时入表；同日 RED 确认转 decided。 |
| `data type` | 数据类型 | 已拍板 | — | — |
| `definition` | 定义 | 已拍板 | — | Definition vs. Application 译作「定义和应用」。 |
| `instance` | 实例 | 已拍板 | — | — |
| `immutable` | 不可变 | 已拍板 | 首次出现用双语并列 | — |
| `mutable` | 可变 | 已拍板 | 首次出现用双语并列 | — |
| `Record` | （保留 Record） | 保留英文 | — | Record 与 Class 是 VL 的两种 patch 类型，保留英文。动词化时可写「记录和类运算」。 |
| `Class` | （保留 Class） | 保留英文 | — | — |
| `node browser` | （保留 NodeBrowser / Node Browser / Nodebrowser） | 保留英文 | 禁用：节点浏览器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「节点浏览器」。 |
| `patch explorer` | （保留 Patch Explorer / PatchExplorer） | 保留英文 | 禁用：草图浏览器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「草图浏览器」。 |
| `help browser` | （保留 HelpBrowser / Help Browser） | 保留英文 | 禁用：帮助面板 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「帮助面板」。 |
| `help patch` | 帮助文档 | 已拍板 | — | — |
| `category` | 目录 | 已拍板 | 禁用：类别目录 | 指 VL 里节点的归类层级。现有译文 13 处用「目录」，C# 那页写成「类别目录」 属离群值。注意不要和文件系统的目录混淆，必要时写「节点目录」。 |
| `library` | 节点库 | 已拍板 | 禁止裸用英文 | 中文语境里不要裸用 Library。指 NuGet 包形态的第三方库时也用「节点库」。 |
| `editor extension` | 编辑器扩展 | 已拍板 | 禁用：编辑环境扩展 | 现有译文标题用「编辑器扩展」、正文链接用「编辑环境扩展」，取前者。 |
| `NuGet` | （保留 NuGet / NuGets） | 保留英文 | — | 现有译文有 nuget 22 处、Nuget 14 处、NuGet 6 处三种写法。统一为官方写法 NuGet（复数 NuGets）。检查器会跳过代码块与链接地址，nuget.org 这类不受影响。 2026-12：上游从 vvvv 8.0 起把「VL 的 NuGet」改叫 pack（见下一条）。NuGet 只在 指 NuGet 这个包管理系统本身、或 nuget.org 上的通用 .NET 包时才用。 |
| `pack` | （保留 Pack / Packs） | 保留英文 | — | 上游 2026-11（e01b8fa「nuget is now pack」）起，VL 的 NuGet 统一改叫 pack， 界面上有 Packs 分区、packs 浏览器、local packs 等。保留英文，与 Operation / Pad / Spread 同一策略，大写成 Pack。不译作「包」：「包」已经是 package 的通用译法 （包仓库、源码包、包管理器），混用会让读者分不清这是 vvvv 的概念还是泛指； 也不译作「扩展包」，那会和编辑器扩展（Extensions）撞（--noextensions 的说明里 「编辑器扩展包」指的正是扩展，不是 pack，所以没把它列进 forbid）。2026-12-23 由 RED 拍板。 Packman 是界面名，照旧写 Packman，标题沿用「包管理器」。 |
| `dependency` | 依赖 | 已拍板 | 首次出现用双语并列 | — |
| `project` | 项目 | 已拍板 | — | — |
| `tag` | 标签 | 已拍板 | — | — |
| `theme` | 主题 | 已拍板 | — | — |
| `settings` | 设置 | 已拍板 | — | — |
| `Quad` | （保留 Quad） | 保留英文 | — | 编辑窗口左上角的灰色 logo 方块。首次出现时加括号释义。 |
| `spread` | （保留 Spread / Spreads） | 保留英文 | — | 保留英文。vvvv 社区口语里 Spread 就是 Spread，没有任何中译能不损失含义 （它既不是数组也不是列表，是 vvvv 特有的数据组织方式）。首次出现可加括号 简述，正文一律用 Spread。2026-08-12 由 RED 拍板。 |
| `delegate` | （保留 Delegate / Delegates） | 保留英文 | — | 保留英文。与 spread 同理，是 VL/.NET 的技术概念。2026-08-12 由 RED 拍板。 |
| `generic` | （保留 Generic / Generics） | 保留英文 | — | 保留英文。中文里「泛型」是成熟译法，但 RED 选择与 spread / delegate 保持一致， 且 VL 界面上的 `Is Generic` 本来就是英文原样呈现。2026-08-12 拍板。 |
| `interface` | 接口 | 已拍板 | — | VL / .NET 的 interface。按仓库既有事实定：现有译文 27 处「接口」，无其他译法。 注意 VL 界面上节点类型图标叫 Interface 时是字面值。2026-12-23 入表，同日 RED 确认转 decided。 |
| `type inference` | 类型推断 | 已拍板 | — | 通用编程语言术语，沿用 changelog 里已有的「类型推断」。2026-12-23 入表，同日 RED 确认转 decided。 |
| `group patch` | （保留 group patch / group patches / Group patch / Group Patch） | 保留英文 | — | 保留英文。2026-08-12 由 RED 拍板。 大小写放宽到四种：上游自己就不一致（groups.md 用 Group patch，patches.md 用 group patch），而作为并列的类型名（与 Document Patch / Datatype Patch 同列）时 标题式大写才是对的。句中行文用小写。 |
| `property` | 参数 | 已拍板 | — | 沿用现有译文的「参数」。注意与下面的 option 区分：过去两者都被译成「参数」， 是全书最容易混淆的一处。property 是数据类型上定义的可读写成员，option 是界面选项。 |
| `option` | 选项 | 已拍板 | — | 界面上的选项，译「选项」不译「参数」—— 后者留给 property。 这是为解开撞词而做的调整，翻译时务必按语境分清。 |
| `data hub` | （保留 Data Hub / data hub / Data Hubs / data hubs） | 保留英文 | 禁用：数据枢纽 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「数据枢纽」。 |
| `data source` | 数据源 | 已拍板 | 首次出现用双语并列 | 与 data sink 成对。这一对是数据流的地基词，几乎每页都要用，所以先于 Language 章拍板。单说 source 时也译「数据源」—— 但「源文档」「源码」这类 与数据流无关的 source 不受本条约束，按语境正常译。 |
| `data sink` | （保留 Data Sink / data sink / Data Sinks / data sinks） | 保留英文 | 禁用：数据汇点 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「数据汇点」。 |
| `reference` | 引用 | 已拍板 | 首次出现用双语并列 | 指向内存中某个位置的引用，与不可变数据相对。不要译成「参考」， 也不要与 hyperlink 的「链接」或 link 的「连线」混淆。 |
| `builder` | 构建器 | 已拍板 | 首次出现用双语并列 | Builder 模式的标准中译。刻意不用「构造器」—— 那个词在 .NET 语境里 已经被 constructor 占了，两者在同一本书里撞车会很难拆。 类型名 SpreadBuilder 保留英文原样，正文泛指时用「构建器」。 |
| `aspect` | （保留 Aspect / Aspects / aspect / aspects） | 保留英文 | — | 保留英文。两个现成的中译都会撞车：「切面」是 AOP 的 aspect，和这里 「标记节点面向哪类用户」完全是两回事；「特性」在 .NET 语境里已被 Attribute 占了，而本章正好同时在讲 .NET。Aspect 的取值本身 （Advanced / Internal / Experimental / Obsolete / Adaptive） 是 VL 里的目录名，必须原样保留 —— 词保留英文，读者反而对得上界面。 大小写放宽到四种：标题式与句中式上游都在用。 |
| `adaptive` | 自适应 | 已拍板 | — | 指 VL 的 adaptive 节点体系（每个类型都能实现同一个节点签名）。 注意目录名 `Advanced`、`Math.Adaptive` 这类是界面上的字面值，保留英文。 |
| `node factory` | 节点工厂 | 已拍板 | 首次出现用双语并列 | — |
| `boygrouping` | （保留 Boygrouping / boygrouping / boygroup / Boygroup） | 保留英文 | — | vvvv 的分布式渲染功能。保留英文：beta 时代社区就这么叫，界面图标、论坛、 上游文档里也都是这个词。页面标题写「Boygrouping / 分布式渲染」，正文不译。 2026-10-25 翻 hde/boygrouping 页时由 RED 拍板。 |
| `control point` | 控制点 | 已拍板 | — | 区块边框上进出数据的点。现有译文一直这么用，2026-12 补入表。 |
| `smell` | （保留 smell） | 保留英文 | — | 上游拿它统称 Advanced / Experimental / Obsolete / Internal / Hidden 这组节点标记， 与代码里的 [Smell] 特性同名，保留英文；每页首次出现时括注这五个标记。 2026-12 随 changelog/8.x.md 入表。 |
| `choice provider` | （保留 Choice Provider / Choice Providers / choice provider） | 保留英文 | 禁用：选项提供者 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「选项提供者」。 |
| `pin editor` | （保留 Pin Editor / Pin editors / pin editor） | 保留英文 | 禁用：针脚编辑器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「针脚编辑器」。 |
| `sub-pack` | 子 Pack | 已拍板 | — | 承接 pack 保留英文的决定；见 extending/creating.md 的 vl.subs.json。 |
| `Trusted Publishing` | （保留 Trusted Publishing） | 保留英文 | — | nuget.org 的功能名与菜单名，保留英文，首次出现括注「可信发布」。 |
| `Reference Manager` | （保留 Reference Manager） | 保留英文 | 禁用：引用管理器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「引用管理器」。 |
| `locked pack` | 锁定的 Pack | 已拍板 | — | Packman 里原来的 Built-in packs，8.0 起叫 Locked packs。 |
| `Self-contained` | （保留 Self-contained） | 保留英文 | — | 导出选项名，保留英文；正文按需解释为「自带 .NET 运行时」。 |
| `Satori GC` | （保留 Satori GC） | 保留英文 | — | .NET 的一种垃圾回收器名，保留英文。 |
| `Packman` | （保留 Packman） | 保留英文 | 禁用：包管理器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「包管理器」。 |
| `Solution Explorer` | （保留 Solution Explorer） | 保留英文 | 禁用：方案浏览器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「方案浏览器」。 |
| `Channel Browser` | （保留 Channel Browser） | 保留英文 | 禁用：通道浏览器 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「通道浏览器」。 |
| `App Health` | （保留 App Health） | 保留英文 | 禁用：应用健康 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「应用健康」。 |
| `Build Result` | （保留 Build Result） | 保留英文 | 禁用：构建结果 | 2026-12-23 RED 拍板：vvvv 界面上的窗口和功能名一律保留英文，和 IOBox 同一处理。原译「构建结果」。 |
| `package source` | 包源 | 已拍板 | — | 与「包仓库」（package repository）同一套词；NuGet 语境里 source 惯译「源」。 nuget.config 里的 <packageSources> 指的就是它。2026-12 随 project-setup.md 新译入表。 |
| `package repository` | 包仓库 | 已拍板 | — | 沿用 compilation.md 已有的译法。`--package-repositories` 是命令行参数， 保留英文原样。「源码包仓库」= source package-repository，同一套词。 |
| `wrapper` | 包装器 | 已拍板 | 首次出现用双语并列 | 动词 wrap 译「包装」。指把第三方 .NET 库裹成 VL 友好形态的那一层。 |
| `border control point` | 边界控制点 | 已拍板 | 首次出现用双语并列 | 区块边框上那些让数据进出的控制点。上游正文里大量简写为 BCP， 译文首次出现给出全称并标注 BCP，之后沿用 BCP —— 一页里出现几十次， 全写中文会把句子压垮。 |
| `patch inlay` | 内嵌草图 | 已拍板 | 首次出现用双语并列 | IRegion API 里指区块内部那张由用户打的草图。不译「嵌片」—— 它首先是一张草图， 「内嵌」说的是它的位置。与 region patch 是同一个东西的两种叫法。 |
| `callback` | 回调 | 已拍板 | 首次出现用双语并列 | — |
| `help flag` | 帮助标记 | 已拍板 | 首次出现用双语并列 | 不用「帮助旗标」—— 界面上它就是一个小标记，不是旗子。 |
| `Observable` | （保留 Observable / Observables） | 保留英文 | — | Rx 的核心概念，与 VL 的响应式体系直接对应。保留英文，已有译文即如此。 |
| `mesh` | 网格 | 已拍板 | — | 3D 图形里的标准中译。Stride 的类型名 `Mesh`、`MeshDraw`、`MeshEntity` 等 在正文里保留英文并加反引号 —— 那是界面和代码里的字面名字，与泛指的「网格」分开。 |
| `framebased` | 逐帧 | 已拍板 | — | 与 timebased 成对。节点名和目录名里的 `FrameBased`（如 `ImagePlayer (FrameBased Stride)`、Animation 下的 FrameBased 子目录） 是界面字面值，保留英文原样；正文行文用「逐帧」。 |
| `timebased` | 基于时间 | 已拍板 | — | 与 framebased 成对。不译「时基」—— 那在视频领域另有所指（time base）。 |
| `slice` | （保留 slice / slices / Slice / Slices） | 保留英文 | — | 保留英文，与 spread 同理 —— Spread 里的一项就叫 slice，这是 vvvv 社区口语。 按仓库既有事实定：现有译文 16 处全是裸用英文，0 处「切片」。 大小写放宽到四种：句中行文用小写（loops.md 全篇如此）， 作为类型名或节点名的一部分时（GetSlice、Slice 类型）才大写。 |
| `shader` | 着色器 | 已拍板 | 首次出现用双语并列 | 按仓库既有事实定，不是新拍：现有译文 42 处「着色器」对 17 处裸用， 而裸用的多是 `shaders` 文件夹名、SDSL、ShaderFX 这类专名。 刻意不设 forbid_bare_en —— 那些专名必须保留原样。 |
