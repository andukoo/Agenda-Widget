# 日程与待办

[一键导入 Scripting](https://scripting.fun/import_scripts?urls=%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fandukoo%2FAgenda-Widget%2Fmain%2FAgenda.scripting%22%5D) · [下载 1.0.0](./Agenda.scripting)

在 iPhone 打开脚本，允许访问日历与提醒事项。添加 Scripting 小组件，长按编辑并选择「日程与待办」。

- 小号可同时放两个，参数分别填「日程」和「待办」，按高度显示 5 或 6 条。
- 中号左侧日程、右侧待办，各 3 条。日期下的短条表示数量，每格最多 4 段，橙红为未完成待办，灰色为日程。
- 大号上方为八天日历，下方依次列出日程、待办，各 3–4 条。圆点和短条含义相同。

默认显示未来 31 天内正在进行和即将开始的日程，以及按截止日期排列的待办。未排期的待办放在有日期的后面。点日期只看当天，再点同一日期恢复近期。中号与大号分别记忆选择，过午夜自动重置。

点待办行会写回系统提醒事项。已完成的排在末尾，有空位才显示划线项，可再点撤销。近期视图仅保留今天完成的记录。组件每 15 分钟请求刷新，实际时间由系统安排。数据只在本机处理。

从源码打包请在仓库根目录运行 `zip -X Agenda.scripting script.json index.tsx widget.tsx app_intents.tsx data.ts`。
