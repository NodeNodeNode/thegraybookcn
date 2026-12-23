---
title: Publishing Packs / 发布 Pack
slug: /extending/publishing
source_path: reference/extending/publishing.md
source_blob: 561f5f52dea153014580dbf096358b7175d08f51
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 新增 Trusted Publishing：无需 API key 即可发布到 nuget.org
---

[源文档地址](https://thegraybook.vvvv.org/reference/extending/publishing.html)

这份指南讲怎么在你的 GitHub 仓库上配一套工作流，用 [PublishVLNuget](https://github.com/vvvv/PublishVLNuget) 这个 GitHub Action 把插件发布到 nuget.org 或任何你想要的源。

本指南假定你已经有了 GitHub 和 nuget.org 的账号，并且能访问一个已有的 VL GitHub 仓库。

## 参考实例 {#references}

这里讲的配置目前正被以下这些节点库使用：

* [VL.IO.OSC](https://github.com/vvvv/VL.IO.OSC)
* [VL.Devices.AzureKinect](https://github.com/vvvv/VL.Devices.AzureKinect)
* [VL.Devices.Nuitrack](https://github.com/vvvv/VL.Devices.NuiTrack)
* [VL.Devices.RealSense](https://github.com/vvvv/VL.Devices.RealSense)
* [VL.OpenCV](https://github.com/vvvv/VL.OpenCV)

尽管拿它们作为你自己节点库的起点。

## A brief introduction to GitHub Actions / GitHub Actions 简介 {#a-brief-introduction-to-github-actions}

GitHub Action 是一些用途明确的小脚本，用来把仓库上的任务自动化。它们是*工作流*的构件：把若干 action 一个接一个串进自己的小脚本，再决定这个工作流在什么条件下触发（`main` 上有新提交、打了新标签等等）。

我们这个 action 会替你做这些事：

* 编译你的 Visual Studio 解决方案，如果你的插件有的话
* 如果你不想每次都把包图标提交进仓库，就从一个外部网址下载它
* 用 `nuspec` 或 `csproj` 文件把你的 NuGet 打包
* 把它发布到 nuget.org（或任何其他源）

一个 action 接受输入参数，以键值对的形式列出。在工作流脚本里，我们这个 action 大概长这样：

```yaml
- name: Publish VL Nuget
    uses: vvvv/PublishVLNuget@1.1.0
    with:
    csproj: src\VL.MyLib.csproj
    nuspec: deployment\VL.MyLib.nuspec
    icon-src: https://foo.bar/icon.png
    icon-dst: ./deployment/nugeticon.png
    nuget-user: ${{ secrets.NUGET_USER }}
```

这个 action 能处理的全部输入参数，见它的 [GitHub 仓库（英文）](https://github.com/vvvv/PublishVLNuget#inputs)。

关于 GitHub Actions 的更多信息，见[官方文档（英文）](https://docs.github.com/en/free-pro-team@latest/actions)。

## Preliminary notes / 若干预备说明 {#preliminary-notes}

### nuspec file / nuspec 文件 {#nuspec-file}

nuspec 文件装着这个 NuGet 的元数据：版本、作者、依赖，同时指定最终的包里该含哪些文件。建议放在仓库根目录的 `deployment` 文件夹里，不过放哪儿都行。

关于 `nuspec` 文件格式的更多信息，见 Microsoft 的[文档（英文）](https://docs.microsoft.com/en-us/nuget/reference/nuspec)。

#### Dependencies / 依赖 {#dependencies}

在 nuspec 文件里，确认你把这个节点库／项目需要的 NuGet 都列在了 `dependencies` 一节下。

#### Assets, binaries, help files, etc. / 资源、二进制文件、帮助文档等等 {#assets-binaries-help-files-etc}

在 nuspec 文件里，确认你把所有资源、dll、帮助文档等等都列在了 `files` 一节下。

#### Version / 版本 {#version}

你的包版本应该遵循 [semver](https://semver.org/) 规范。

一个 NuGet 包可以有两种版本：正式版或预发布版。

预发布包意味着这个包还在开发中：东西可能在两个版本之间剧烈变化，功能也可能时不时失效或不稳定。

正式版包意味着这个包已经为生产环境做过充分测试和打磨：不预期有重大破坏性改动，稳定性可以信赖。

如果你想发布包的预发布版本，就得告诉 nuget.org 这确实是个预发布版本。做法是在包版本的末尾加上 `-alpha` 后缀。

### `csproj` 文件 {#csproj-file}

如果你的插件有 `csproj` 文件，它也可以代替 `nuspec` 文件来打包你的 NuGet。更多信息请参阅 NuGet 文档的[这一节（英文）](https://docs.microsoft.com/en-us/nuget/create-packages/creating-a-package-msbuild)。

如果你打算这么用，只要把这个 GitHub Action 的 `nuspec` 输入省掉即可。

### Package icon / 包图标 {#package-icon}

我们这个 GitHub Action 可以用 `icon-src` 和 `icon-dst` 两个输入参数从外部指定包图标，这样就不必把图标提交进仓库 —— 每次工作流运行都会下载它并放进包里。

请注意 `icon-dst` 输入参数必须指向仓库里一个**已经存在**的文件夹。我们建议你干脆下载到仓库根目录，像这样：

```yaml
(...)
- name: Publish VL Nuget
    uses: vvvv/PublishVLNuget@1.1.0
    with:
    (...)
    icon-src: https://wwww.url.to/nugeticon.png
    icon-dst: ./nugeticon.png
```

#### 用 `nuspec` 文件 {#using-a-nuspec-file}

在你的 action 里，把图标的目标位置设为仓库根目录：

```yaml
(...)
- name: Publish VL Nuget
    uses: vvvv/PublishVLNuget@1.1.0
    with:
    (...)
    icon-src: https://wwww.url.to/nugeticon.png
    icon-dst: ./nugeticon.png
```

:::note
工作流文件里的路径，相对的是仓库根目录。
:::

然后在 `file` 一节里，nuspec 要从「action 下载它的那个位置」引用（`src` 属性），再放到你想要的地方（`target` 属性）—— 注意 `target` 得和 `metadata` 一节期望的位置对上。

```xml
(...)
    <metadata>
        (...)
        <icon>icon\nugeticon.png</icon>
    </metadata>
    <files>
        (...)
        <file src="..\nugeticon.png" target="icon\">
    </files>
(...)
```

:::note
nuspec 文件里的路径，相对的是这个文件自己所在的位置。
:::

#### 用 `csproj` 文件 {#using-a-csproj-file}

你可以在 Visual Studio 里给项目配图标。注意要填一个**还不存在**的文件路径 —— 那个文件稍后才由 action 下载。这感觉有点怪，因为 Visual Studio 给了你一个 `Browse` 按钮让你挑文件；直接手写路径，跟工作流文件里的 `icon-src` 对上就行。

举例来说，你的工作流文件会长这样：

```yaml
(...)
- name: Publish VL Nuget
    uses: vvvv/PublishVLNuget@1.1.0
    with:
    csproj: src\Whatever\Whatever.csproj
    icon-src: https://wwww.url.to/nugeticon.png
    icon-dst: ./deployment/nugeticon.png
    nuget-user: ${{ secrets.NUGET_USER }}
```

而你的 Visual Studio 配置长这样：

![](https://thegraybook.vvvv.org/images/libraries/publishing_icon_in_visualstudio.png)
Visual Studio

## Using the Action / 使用这个 Action {#using-the-action}

工作流要发布你的插件，得先向 nuget.org 证明它有这个权限。有两种办法：

* [Trusted Publishing](#setting-up-trusted-publishing)（可信发布）：你告诉 nuget.org 哪个仓库、哪个工作流可以发布你的包。哪儿都不用存密钥。
* [API key](#getting-a-nugetorg-api-key)：你创建一个长期有效的 key，存进仓库的 secrets。要发布到 nuget.org 以外的 NuGet 源（比如 GitHub Packages 或私有源），就用这种办法（见这个 action 的 `nuget-feed` [输入参数（英文）](https://github.com/vvvv/PublishVLNuget#inputs)）。

两者选一个就够了。

### Setting up Trusted Publishing / 配置 Trusted Publishing {#setting-up-trusted-publishing}

nuget.org 把 [Trusted Publishing（英文）](https://learn.microsoft.com/en-us/nuget/nuget-org/trusted-publishing)称作更好的发包方式，因为你再也不用管理长期有效的 API key 了。取而代之的是：工作流每次运行时，我们的 action 都会向 nuget.org 要一个临时 key，只在一小时内有效。没什么要复制，没什么会泄露，也没什么要续期。

下面这几步带你走完 nuget.org 的配置。开始之前，请确认你有一个可用的账号并已登录 nuget.org。

1. 点右上角你的用户名
2. 在弹出的菜单里点 `Trusted Publishing`
3. 点 `+ Create`
4. 在 `Policy Name` 下随便填一个方便你认出这条策略的名字，比如仓库名
5. 在 `Package Owner` 下按你的情况选对选项：如果这个包该归属于你所在的某个组织而不是你个人，现在就选那个组织
6. 在 `CI/CD Provider` 下选 `GitHub Actions`
7. 在 `Repository Owner` 下填仓库所属的 GitHub 用户或组织
8. 在 `Repository` 下填仓库名
9. 在 `Workflow File` 下填工作流文件名 —— 照本指南走的话就是 `main.yml`。只填文件名，不带 `.github/workflows/` 路径
10. `Environment` 留空，除非你的工作流用了 GitHub Actions 的 environment
11. 在 `Select Scopes` 下确认勾上了 `Push` 和 `Push new packages and package versions`
12. 在 `Glob Patterns and Packages` 下填 `*`，允许这个包所有者名下的所有包；或者填你的包 ID，只允许这一个
13. 点 `Create`

接着把你的 nuget.org 用户名加进仓库的 secrets。做法请参阅 GitHub 文档的[这一页（英文）](https://docs.github.com/en/actions/reference/encrypted-secrets#creating-encrypted-secrets-for-a-repository)。记住你这个 secret 的名字，下一步创建工作流文件时会用到。我们建议就叫它 `NUGET_USER`。

:::note
用户名指的是你 nuget.org 个人资料上的名字，**不是你的邮箱地址**。而且必须是创建这条策略的那个用户 —— 哪怕包归属于某个组织。
:::

:::note
新建的策略可能只临时生效 7 天，私有仓库通常会这样。在这 7 天内跑一次工作流，策略就永久生效了。错过了的话，可以在 `Trusted Publishing` 页面上重新开始 7 天计时。
:::

:::note
我们的 action 只在 nuget.org 上支持 Trusted Publishing。其他 NuGet 源请按下文用 API key。
:::

### Getting a nuget.org API key / 取得 nuget.org 的 API key {#getting-a-nugetorg-api-key}

如果你要发布到 nuget.org 以外的 NuGet 源，或者用不了 Trusted Publishing，可以改用 API key。这种情况下可以跳过上一节。

下面这几步带你走完 nuget.org 的配置。开始之前，请确认你有一个可用的账号并已登录 nuget.org。

1. 点右上角你的用户名
2. 在弹出的菜单里点 `API Keys`
3. 点 `+ Create`
4. 在 `Key Name` 下填仓库名或项目名 —— 全世界的人敲 `nuget install <你的包名>` 时用的就是它
5. 在 `Package owner` 下按你的情况选对选项：如果这个包该归属于你所在的某个组织而不是你个人，现在就选那个组织
6. 在 `Glob Pattern` 下填：`*`
7. 点 `Create`

:::warning
这时你应该会看到刚创建的包出现在列表里，并带一条黄色警告提醒你复制你的 key。**这一步至关重要，因为这是你唯一一次能复制到这个值的机会。**
:::

点包描述下面的 `Copy`，把它加进你仓库的 secrets。做法请参阅 GitHub 文档的[这一页（英文）](https://docs.github.com/en/actions/reference/encrypted-secrets#creating-encrypted-secrets-for-a-repository)。记住你这个 secret 的名字，下一步创建工作流文件时会用到。我们建议就叫它 `NUGET_KEY`。

### Creating the workflow file / 创建工作流文件 {#creating-the-workflow-file}

在你仓库的 `.github/workflows` 目录里新建一个 `main.yml` 文件。你的仓库结构应该长这样：

```text
├── .github
│   └── workflows
│       └── main.yml
├── deployment
│   ├── VL.MyLib.nuspec
├── help
│   └── Basics
│       ├── HowTo Foo.vl
│       └── HowTo Bar.vl
├── src
│   └── MyLib
│       ├── Baz.cs
│       ├── MyLib.csproj
│       └── MyLib.sln
├── README.md
└── VL.Whatever.vl
```

在用 `PublishVLNuget` 之前，你需要先加上几个它依赖的、已有的其他 action。所以在你的 `main.yml` 文件里粘贴以下内容：

```yaml
name: push_nuget

# on push on main
on:
  push:
    branches:
      - main
    paths-ignore:
      - README.md

jobs:
  build:
    runs-on: windows-latest
    permissions:
      id-token: write
      contents: read
    steps:
    - name: Git Checkout
      uses: actions/checkout@master
    
    - name: Setup MSBuild.exe
      uses: microsoft/setup-msbuild@v3

    - name: Setup Nuget.exe
      uses: nuget/setup-nuget@v4.0
```

`on` 一节描述这个工作流在什么条件下被触发。这里我们指定：当 `main` 上有新提交时触发，**除非**改的是 `README.md`。

`permissions` 一节只有 Trusted Publishing 才需要。`id-token: write` 让工作流能向 nuget.org 证明自己的身份。一旦设置了权限，默认权限就没了，所以还得加上 `contents: read`，git checkout 才能照常工作。如果你用 API key，整节都可以省掉。

接着，在我们的 job 里加三个 action：

* `actions/checkout` 确保用的是最新版的 git checkout action
* `microsoft/setup-msbuild` 确保我们的 action 能用 `msbuild.exe` 来编译你的解决方案
  * 因此，如果你的插件没有 Visual Studio 解决方案，这一条可以省掉
* `nuget/setup-nuget` 安装 `nuget.exe`。我们的 action 需要它来打包并把你的插件推到 nuget.org

现在一切就绪，可以把我们的 action 加上并填好它的参数了。

```yaml
- name: Publish VL Nuget
    uses: vvvv/PublishVLNuget@1.1.0
    with:
    csproj: src\VL.MyLib.csproj
    nuspec: deployment\VL.MyLib.nuspec
    icon-src: https://foo.bar/nugeticon.png
    icon-dst: ./nugeticon.png
    nuget-user: ${{ secrets.NUGET_USER }}
```

:::note
工作流文件里的路径，相对的是你仓库的根目录！
:::

想知道 `{{ secrets.NUGET_USER }}` 是什么？见[配置 Trusted Publishing](#setting-up-trusted-publishing)。

如果你用的是 API key，把最后一行换成 `nuget-key: ${{ secrets.NUGET_KEY }}`，并参阅[取得 nuget.org 的 API key](#getting-a-nugetorg-api-key)。

### Push! / 推送！ {#push}

现在推到 `main` 分支就能触发一次新部署。记得先把 `nuspec` 或 `csproj` 里的版本号往上抬 —— 否则 nuget.org（或你用的任何源）会拒收。

到你仓库的 *Action* 一栏可以实时监看工作流的运行。工作流运行期间若有错误，会显示在这里。

![](https://thegraybook.vvvv.org/images/libraries/publishing_workflow_run_report.png)
工作流运行报告

### Categorize the pack / 给 Pack 归类 {#categorize-the-pack}

想让 nuget.org 上的 Pack 出现在[包浏览器](https://vvvv.org/packs)里，请确认：

* 这个 Pack 带一个 “VL” 标签 —— 这样它就会出现，但只在 “Unsorted” 分类里
* 这个 Pack 被加进了[精选节点库清单](https://github.com/vvvv/PublicContent/blob/master/Libraries.xml)—— 这份清单定义了浏览器里用的分类。注意：一个 Pack 可以出现在多个分类里！
