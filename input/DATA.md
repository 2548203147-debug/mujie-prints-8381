# 原始图文资料 / Artwork inputs

## 内容文件

catalog.json 中的 artist 和 bio 为作者名与简介。series 行为系列代码、中文名、英文名。years 为三个年份。projects 为六项独立条目，按 P01 到 P06 排列。每个双语字段数组的第 0 个元素为中文，第 1 个为英文。以下数据是为网页练习自拟的印刷规格，不能解读为现实作者、客户或实际销量。

|编号|题名|组别|年|规格 mm|印量|
|---|---|---|---|---|---|
|P01|橘树上的访客|field|2026|320 × 240|48|
|P02|正午电车|town|2026|400 × 300|30|
|P03|守灯人的信|page|2025|280 × 210|80|
|P04|傍晚的玉兰|field|2025|360 × 270|36|
|P05|雨后菜场|town|2024|240 × 180|64|
|P06|迎风出港|page|2024|300 × 225|56|

- code 是作品主键。group 是系列代码，year 为年份，title 为题名，kind 为版种或用途。
- w、h 是纸上宽和高，单位毫米。edition 为版次印量。note 与 method 为双语短文。
- inks 给出三种印色，names 是与之逐一对应的三组中英文色名。图形使用这三种墨色和纸色，不需要外部图片。

## 画稿文件

blocks.js 只提供原画形状，不包含成品的筛选、页面、试印状态、收藏或下载逻辑。用 printBlocks(project) 取得长度为三的数组。每项是一组 SVG 内部图元字符串，取值为固定输入内的路径、曲线、椭圆、矩形或纹理线。可作为浏览器脚本或 Node 模块。以每件作品为单位调用，把三组图元按 0、1、2 的顺序分别放在 g 元素里，画布为 800 × 600，背景纸色 #f8edcf，端点和折角宜用圆角。

每块版可以带纸色留白和覆盖形状。以平移变换对单个 g 做水平位移。隐藏的层不绘制，超出边缘的部分按原画框裁剪。偏移用画布单位，和展示用的毫米尺寸、屏幕像素无关。原版永远显示三层且偏移全零。这是分层插画预览，没有真实油墨透明度或印刷机色彩管理。

## Editorial rules

The catalog is synthetic and supplied locally. Pair code with the same project record when calling printBlocks. The three returned fragments use an 800 by 600 grid and paper colour #f8edcf. Render in the supplied order. A shift moves an entire group in drawing units. Preserve the original state for all thumbnails and exported images. The featured work uses the full P01 to P06 walk, independent of the filtered list.
