# Finviz Chart Helper

A small Chrome extension that improves the Finviz chart toolbar workflow.

一个用于改善 Finviz 图表工具栏操作流程的小型 Chrome 扩展。

## What It Does

When using the website's built-in `Measure` tool:

- Press `Ctrl+Q` to trigger the website's `Measure` button.
- Click the website's `Measure` button to enter measure mode.
- Left-click once on the chart to start measuring.
- Move the mouse to preview the measurement.
- Left-click again to finish the measurement, using the website's original behavior.
- Right-click while a measurement is in progress to switch back to the `Mouse` arrow tool and cancel the current measurement.

## 功能

使用网站自带的 `Measure` 测量工具时：

- 按 `Ctrl+Q`，等同于点击网站自带的 `Measure` 按钮。
- 点击网站自带的 `Measure` 按钮进入测量模式。
- 在图表上左键点击一次，开始测量。
- 移动鼠标预览测量结果。
- 再次左键点击，使用网站原本逻辑完成测量。
- 测量进行中右键点击，会自动切回 `Mouse` 箭头工具，并取消当前测量。

## Install

1. Download or clone this repository.
2. If you downloaded a ZIP file, unzip it first.
3. Open Chrome and go to `chrome://extensions/`.
4. Turn on `Developer mode`.
5. Click `Load unpacked`.
6. Select the extension folder, the folder that contains `manifest.json`.

After installing or updating the extension, refresh the target Finviz page.

## 安装

1. 下载或克隆这个仓库。
2. 如果下载的是 ZIP 文件，请先解压。
3. 打开 Chrome，进入 `chrome://extensions/`。
4. 打开 `Developer mode` 开发者模式。
5. 点击 `Load unpacked`。
6. 选择插件文件夹，也就是包含 `manifest.json` 的那个文件夹。

安装或更新扩展后，请刷新目标 Finviz 页面。

## Updating During Development

After changing any extension files:

1. Go to `chrome://extensions/`.
2. Click the refresh button on this extension's card.
3. Refresh the Finviz page.

## 开发时更新

修改任何扩展文件后：

1. 进入 `chrome://extensions/`。
2. 点击这个扩展卡片上的刷新按钮。
3. 刷新 Finviz 页面。

## Notes

This extension is designed for Finviz chart pages that include the `Measure` and `Mouse` toolbar buttons.

## 说明

这个扩展适用于带有 `Measure` 和 `Mouse` 工具栏按钮的 Finviz 图表页面。