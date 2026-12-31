# 木芥版画室 / Mu Jie Prints

## 中文试玩

双击 index.html，点橘树封面。单看“松绿”，把滑杆调到 +11。点当前仅剩的颜色，页面应拒绝清空。把这张放入选集。到上一张 P06 再加入一件，打开整理选集，把 P06 移到最前，切英文保存。重新打开下载的 HTML，第一件应是 Out on the Wind，第二件 Citrus Visitor 已恢复三色原版。

按 Escape 逐层退出。回到目录，选街巷一日和 2025，应出现空结果。恢复后切最早在前，看 P05、P06 是否排在最前。详情上下翻阅只在当前结果中循环。选集和试印留在内存，本次可随时切换语言，刷新清空。图录采用浏览器的下载功能，具体保存位置取决于浏览器设置。

## English quick start

Open index.html locally. Select EN and open the cover. Isolate the pine layer and shift it by 11 units. Add the print and browse to P06 with the previous arrow. Add P06, move it to the top of My folio and save a booklet. Reopen it offline to see two original full-colour prints. Esc closes the topmost dialog. Use the filters to find City hours in 2025 and reset the empty selection.

## Rebuild / 核验

成品为单页，运行无需服务器或安装。Windows、Chromium 151、Node.js 24.24.0 实测。想从源文件生成并检查成品，在解压目录内执行下列命令，仅用 Node 内置模块。

    node build.cjs
    node build.cjs --check
    node tests/check.cjs

第一条从输入和 src 生成 index.html，第二条检查源与入口是否一致，第三条检查目录、试印、选集与图录。任何断言失败会返回非零。输出的图录无需 Node。

- 交给答题方的材料为 BRIEF.md 与 input/ 三个输入文件。完整参考交付中另有 src/、index.html、build.cjs、tests/、评分、来源、本文和核验记录。
- src/edition.js 是筛选、图层和图录生成逻辑。src/room.js 是 DOM 事件与本地下载。src/studio.html 和 press.css 是页面与样式。
- 可执行检查覆盖可枚举状态，另据 VERIFICATION.md 核对键盘与移动界面。RUBRIC.md 提供逐条要求。
