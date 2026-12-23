---
title: Synchronizing machines to the High Precision Clock / 用 PTP 高精度时钟同步多台机器
slug: /best-practice/ptp
source_path: reference/best-practice/ptp.md
source_blob: a24f1ea13762d8152a456a908a1db9be4aed9e40
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: 新译：把 Windows 系统时间同步到 PTP 高精度时钟源
---

[源文档地址](https://thegraybook.vvvv.org/reference/best-practice/ptp.html)

从 Windows 10 起<!-- Q: 上游原文是「Windows10 (build)」，具体 build 号没写 -->，Windows 的系统时间可以同步到使用 [PTP（德文）](https://de.wikipedia.org/wiki/Precision_Time_Protocol)（Precision Time Protocol，精确时间协议）的高精度时间源。PTP 比 Windows 默认用来同步时间的 NTP（Network Time Protocol，网络时间协议）更精确。

## Overview / 概览 {#overview}

你的局域网里至少要有一个 PTP 源。如果有好几个，它们会自己商量出谁当 `Grandmaster`（主时钟）。

## Configure Windows as a PTP client / 把 Windows 配成 PTP 客户端 {#configure-windows-as-a-ptp-client}

在系统上配置 PTP 要分几步：

1. 确认系统里有这个 dll：`C:\Windows\System32\ptpprov.dll`。
1. 检查系统的某块有线网卡是否支持 PTP（Wi-Fi 不行）：
    1. 打开 `View Network Connections > 右键 > Properties > Configure > Advanced`。
    1. 找到 `PTP Protocol Timestamp` 并启用。有些网卡压根不支持。
    1. 如果系统有好几块网卡，必须把启用了 PTP 的那块设成首选，时间服务才会选中它：在这块网卡的 `Properties` 里打开 `Internet Protocol Version 4 (TCP/IPv4) > Properties > Advanced`，关掉 `Automatic metric`，填一个比其他网卡都小的值。
1. 运行注册表文件<!-- Q: 上游原文写的是「registry file (link)」，链接还没补上 -->来设置几个键：
    1. 添加一个 `PtpClient` 键（Computer\HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\w32time\TimeProviders\PtpClient）及其若干子键，具体见[这篇文章（英文）](https://techcommunity.microsoft.com/blog/networkingblog/windows-subsystem-for-linux-for-testing-windows-10-ptp-client/389181)。**注意**：`PtpMasters` 键要设成你的 PTP 时间源的 IP（可以有多个）。
    2. 更新 `Config` 键（Computer\HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\w32time\TimeProviders\Config）下的一些子键，具体见 [Configuring Systems for High Accuracy（英文）](https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/configuring-systems-for-high-accuracy)。
    1. 禁用 NtpClient，只保留 PtpClient。
1. 在 Windows 防火墙里放行 UDP 端口 319 和 320 的入站与出站。PTP 协议要用这两个端口。

配置好之后：

1. 以管理员身份打开 `Command Line`
1. 重启时间服务：`net stop w32time && net start w32time`
1. 确认这个服务开机自动启动（在 `System Services` 里查看）
1. 运行 `w32tm /query /configuration`，列表里应该能看到 PtPClient
1. 运行 `w32tm /query /status /verbose` 查看同步状态。如果 `Source` 显示的是 `Local CMOS Clock`，说明系统还没同步到 PTP。

客户端和服务器协商出同步要花一点时间。`w32tm /query /status /verbose` 会给你一些线索，比如系统上次同步是多少秒以前。

关于 Windows 时间服务的更多资料：

- [Windows Time Service（英文）](https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/how-the-windows-time-service-works)
- [Service Tools and Settings（英文）](https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings?tabs=config)
- [注册表键和防火墙配置（英文）](https://github.com/microsoft/W32Time/tree/master/Precision%20Time%20Protocol/Windows%20Configuration%20Helpers)

### Configuration of a Server (Ptp Time Source) / 配置服务器（PTP 时间源） {#configuration-of-a-server-ptp-time-source}

市面上有专门的 PTP 源硬件，不过 PTP 源服务在一块普通的 Raspberry Pi 5 上就能跑（更早的型号网卡不支持 PTP）。真要高精度时间的话，还可以给树莓派加一个 GPS 接收器。

下面几篇文章讲了怎么在 Linux 上搭建并运行 PTP 服务：

- [Nanosecond accurate PTP server（英文）](https://austinsnerdythings.com/2025/02/18/nanosecond-accurate-ptp-server-grandmaster-and-client-tutorial-for-raspberry-pi/)
- [Windows Subsystem for Linux for testing Windows 10 PTP Client（英文）](https://techcommunity.microsoft.com/blog/networkingblog/windows-subsystem-for-linux-for-testing-windows-10-ptp-client/389181)
- 多播／单播的 [PTPd 配置示例（英文）](https://github.com/Microsoft/W32Time/tree/master/Precision%20Time%20Protocol/PTPd%20Configuration%20Examples)
