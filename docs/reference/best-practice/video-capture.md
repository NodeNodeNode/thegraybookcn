---
title: Video Capture / 采集视频输入
slug: /best-practice/video-capture
source_path: reference/best-practice/video-capture.md
source_blob: 88fb848ea405326de610696f8c7b33977e9da2d2
status: translated
last_synced: '2026-12-23'
content_updated: '2026-12-23'
update_note: VL.Video 改称 Pack；不再说它随 vvvv 一起发布
---

[源文档地址](https://thegraybook.vvvv.org/reference/best-practice/video-capture.html)

要从摄像头和采集卡采集视频，vvvv 提供了几种方案：

## VL.Video {#vlvideo}

引用这个 Pack 就有了 **VideoIn** 节点，支持所有带 [UVC 1.1 驱动（英文）](https://docs.microsoft.com/en-us/windows-hardware/drivers/stream/usb-video-class-driver-overview)的 USB 摄像头。

## VL.Devices.Decklink {#vldevicesdecklink}

用来从 Blackmagic 的 [Decklink](https://www.blackmagicdesign.com/products/decklink/models) 设备采集。

## VL.Devices.uEye {#vldevicesueye}

用来从 IDS Imaging 的 [uEye 相机](https://en.ids-imaging.com/store/products/cameras/sort-by/position/sort-direction/desc.html)采集。
