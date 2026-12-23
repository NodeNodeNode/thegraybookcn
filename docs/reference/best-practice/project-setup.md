---
title: Project Setup / 项目配置
slug: /best-practice/project-setup
source_path: reference/best-practice/project-setup.md
source_blob: 69b5846b7dc969402e0f30bc4da0e81bb7fac5d3
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 新译：大项目怎么配包源、本地调试 Pack、集中管理 Pack 版本
---

[源文档地址](https://thegraybook.vvvv.org/reference/best-practice/project-setup.html)

项目做到一定规模，下面这些可能性就值得了解了。它们全都是可选的：

## Package sources / 包源 {#package-sources}

包源的配置方式和其他任何 .NET 项目一样。

[nuget.org](https://nuget.org) 只是 Pack 的默认来源。做内部开发时，你可能想加一个自己的 NuGet 源，在公开 Pack 之外再提供私有 Pack。注意：一个存放 .nupkg 文件的本地文件夹，也能充当 NuGet 源！

做法是写一个 [`nuget.config`](https://learn.microsoft.com/en-us/nuget/reference/nuget-config-file) 文件，放在主 .vl 文档旁边，或者它的某个上级文件夹里。

打开 .vl 文档时，vvvv 会在同一个文件夹或它的上级文件夹里找 `nuget.config` 文件。

比如要访问托管在 GitHub 上的私有源，可以这样配置：

```xml
<configuration>
  <packageSources>
    <!-- A private online NuGet feed -->
    <add key="MyPrivateNuGetFeed" value="https://nuget.pkg.github.com/GITHUB_USERNAME/index.json" />

    <!-- A local NuGet feed can be specified with absolut or relative path -->
    <add key="MyLocalPackages" value="..\local-packages" />
   
    <!-- Standard NuGet feed -->
    <add key="nuget.org" value="https://nuget.org" />
  </packageSources>
  <packageSourceCredentials>
    <MyPrivateNuGetFeed>
      <add key="Username" value="<GITHUB_USERNAME>" />
      <add key="ClearTextPassword" value="<TOKEN>" />
    </MyPrivateNuGetFeed>
  </packageSourceCredentials>
</configuration>
```

不想用 “ClearTextPassword” 的话，其他写法见 [packageSourceCredentials 的文档](https://learn.microsoft.com/en-us/nuget/reference/nuget-config-file#packagesourcecredentials)！

## Local packs during development / 开发时使用本地 Pack {#local-packs-during-development}

自己在做 Pack 的时候，可以用[命令行参数](/develop-environment/commandline-arguments) `--package-repositories` 让 vvvv 用上它们。这个参数接收一串用分号分隔的路径，每个路径可以是下面三种之一：

- 单个源码包的文件夹，比如装着 `VL.MyLib.vl` 的 `C:\dev\VL.MyLib`
- 子文件夹里有好几个源码包的文件夹，比如 [VL.StandardLibs](https://github.com/vvvv/VL.StandardLibs) 的克隆
- 装着 `.nupkg` 文件的文件夹

### Working on sources / 改源码 {#working-on-sources}

这样找到的源码包，会顶替已安装的同名 Pack —— 不管文档引用的是哪个版本。怎么搭这套环境、怎么让这些包可编辑，见[为已有的节点库贡献代码](/extending/contributing#source-package-repositories)。

### Testing locally built .nupkg files / 测试本地构建的 .nupkg 文件 {#testing-locally-built-nupkg-files}

装着 `.nupkg` 文件的文件夹，会作为 nuget.org 之外的又一个包源。vvvv 从这里还原你的 Pack，和从在线源还原没有两样。所以你看到的，正是用户安装后会拿到的东西：

```
vvvv.exe --package-repositories C:\dev\nupkgs
```

效果和在 [`nuget.config`](#package-sources) 里把这个文件夹加成本地源一样，只是不用在文档旁边放文件。

和其他 Pack 一样，它们会解压到全局 NuGet 包文件夹（`%UserProfile%\.nuget\packages`），或者 `--nuget-path` 指定的文件夹。导出应用用的也是这个文件夹。

:::warning
如果包文件夹里已经有某个 Pack 的同一版本，NuGet 不会再解压一遍。重新构建 Pack 却没改版本号的话，重启 vvvv 之前先把它在那里的文件夹删掉（`<包文件夹>\<小写的 Pack id>\<版本号>`），否则 vvvv 会一直用上一次的构建。另一个办法是把 `--nuget-path` 指向一个单独的文件夹，要清就整个删掉。
:::

### Exporting / 导出 {#exporting}

[导出](/develop-environment/exporting)应用时，vvvv 用到的包源（包括上面这些文件夹）都会写进生成项目的 `NuGet.config`，不用额外加参数。导出只用这些源：用户级 NuGet 配置（`%AppData%\NuGet\NuGet.Config`）里的源，以及导出文件夹上级目录里 `nuget.config` 文件中的源，都不算数。

## Central pack versioning / 集中管理 Pack 版本 {#central-pack-versioning}

如果想在一个项目里集中控制所用 Pack 的版本，就在主 .vl 文档旁边或它的某个上级文件夹里放一个 [Directory.Packages.props](https://learn.microsoft.com/en-us/nuget/consume-packages/central-package-management) 文件。

例如：

```xml
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
  </PropertyGroup>
  <ItemGroup>
    <PackageVersion Include="PackageA" Version="1.0.0" />
    <PackageVersion Include="PackageB" Version="2.0.0" />
  </ItemGroup>
</Project>
```
