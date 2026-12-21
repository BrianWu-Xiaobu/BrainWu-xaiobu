# 你好，我是小布 👋

[关于我](#about-me-关于我) · [项目](#projects-我的项目) · [文章](#writing-我的文章) · [Skills](#skills-智能体技能) · [视频](#videos-我的视频) · [资源库](#resources-资源库)

## About Me 关于我

我是一名 **AI 产品经理**，也做交互设计、写前端代码。我喜欢从一个具体的工作场景出发，做出能上手试的原型，再看看最初的想法哪里需要改。

最近我在研究 **AI 如何辅助企业尽调**。当两份资料里的数字对不上时，AI 能帮人查到哪一步？产品又该怎样呈现证据，让顾问知道接下来该问什么？

我会在这里分享做产品时的设计取舍、实验记录和能复用的工具。

## Projects 我的项目

### BOKI AI · 企业预调工作台

**交互原型**　帮助融资顾问在访谈前梳理企业资料，找出值得追问的问题。

比如，财报收入和银行入账金额有差异，可能只是统计口径不同。我把「交叉核查」「待核实事项」「访谈与补件」分开展示，让顾问先核对依据，再决定要追问什么。

原型可预览资料提交表单和示例报告，尚未接入真实文件上传和 AI 分析。

[项目介绍与本地运行](https://github.com/student-bu/boki_ai_workbench#readme) · [工作台源码](https://github.com/student-bu/boki_ai_workbench/blob/main/dist/workspace.html)

### Apex · 每日训练计划

**已上线**　根据训练基础和目标，自动搭配热身、力量、徒手和拉伸动作。

训练到一半刷新页面，动作不该全变了。我用日期和个人资料生成当天的默认计划，刷新后还能找回同一组动作。想试试别的组合，可以点「换一换」。个人资料只保存在当前浏览器中。

[在线体验](https://student-bu.github.io/apex/) · [项目仓库](https://github.com/student-bu/apex)

## Writing 我的文章

我会从做产品时遇到的问题写起，记录试过哪些方案、怎样验证，以及哪些结果改变了我的判断。

## Skills 智能体技能

这里将分享我为 AI Agent 编写的 Skills，附上适用场景、使用方法和输入输出示例。

## Videos 我的视频

我会用视频演示产品操作，分享从一个想法到可交互原型的制作过程。

## Resources 资源库

- [BOKI AI · 企业预调报告结构示例](https://github.com/student-bu/student-bu/blob/main/assets/report.png) — 看一份报告如何区分已确认的事实和待核实的问题。图中不含真实企业数据。
- [Apex · 训练编排逻辑](https://github.com/student-bu/apex/blob/main/src/lib/plan.ts) — 看代码如何筛选动作、避免重复，并让同一天的默认计划保持一致。
