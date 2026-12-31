# 木芥版画室 / 个人作品集原始需求

## 作者的第一封信

我用木芥这个笔名画三色版画。这次想把三年里六件作品放成一个小网站，给想了解我作品的编辑看。橘树上那只白颊鸟是我最喜欢的一张，请放在开头。常有人问“只印第二种颜色是什么样”，我希望编辑在作品页就能自己试。看完若有两三件合意的，也能带走一份小图录，约稿时好指给我看。

这是为中等难度网站开发题写的虚构委托。把本文件和 input/ 交给答题方。原始素材中已有双语文案、作品信息和每幅图的三块矢量版，答题方自行完成网页、交互及下载逻辑。不要发起真实联络或交易。

## 第一轮 · 作品要便于翻阅

- R1 首页有作者名、P01 橘树上的访客、简介、全部作品入口和工作室说明。突出纸张与图形，六张图完整保留 4 比 3 构图。注明这是虚构作者。
- R2 收齐六幅作品。可按系列与年份交叉筛选，支持新到旧和旧到新，同年的作品按编号从小到大。结果数同步变化。无匹配给出提示和一键恢复。
- R3 从目录打开作品，显示图、编号、标题、年份、系列、类型、印量、毫米尺寸、创作说明及用色方法。可在当前匹配项内前后循环。单件时不用翻页。首页主图始终从 P01 进入六件初始序列，不改变目录筛选。
- R4 作品页可隐藏、恢复、单看三种墨色。拒绝隐藏最后一版并说明原因。能从单层逐个重新叠加。
- R5 允许每一层独立水平错位，范围 −12 到 12 个绘图单位，步长 1，提供数字。隐藏层不接受界面滑动。每件作品分别保留本次会话的试印状态，恢复原版只作用于当前作品。

## 编辑看稿后的补充

- R6 从目录或详情把喜欢的作品放进选集，最多三件，顺序按加入时间。不重复添加，已选项能移除。尝试第四件时不得换掉已有三件。换语言、切年份、在目录上下翻页都不应把选集清空。
- R7 选集能前移、后移、移出。下载一个按当前语言和顺序制作的独立 HTML 图录。图录只含入选作品的原版、标题、编号、年份、尺寸、印量、类型和短文，不带试印错位，不包含应用脚本。为空时禁用下载。
- R8 兼顾中文和英文。键盘左右键可切作品，调节滑杆时左右键只调数字。Escape 先退出上层选集，下一次才退出详情。触屏可翻看、选色和选作品，窄屏内容可纵向滚动。
- R9 在断网浏览器内打开。页面不收集联系方式，不接账号，不永久存储，刷新回到初始状态。附完整源代码、可重建方法、核验步骤和可判定评分表。

## English assignment

Build a bilingual portfolio for the fictional printmaker Mu Jie. Feature Citrus Visitor, browse six works with combined series and year filters, sort by year and use ID as the tie-breaker. Cycle through the current results. Offer an independent three-plate proof for each work with horizontal offsets and at least one visible plate. Select and reorder up to three original prints, then save a static offline HTML booklet in the active language. Preserve the original plates in the booklet even when a preview has been edited. Support mobile and keyboard navigation. Use the provided data and artwork, without external services.
