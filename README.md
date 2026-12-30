# WolfPeek

**让产品自己演一遍，想试的时候随时接手。**

一张项目小图能讲清多少事？看 Spark 把一个桌游想法拆成三步，再勾掉第一项。你可以在任何一步改写输入、换模板或改任务。

![Spark 从桌游灵感到勾掉第一项任务的操作回放](docs/demo.gif)

下载仓库，双击 [assets/interactive.html](assets/interactive.html) 即可离线体验。演示使用本地模板，鼠标移动不会打断播放，点击或键盘进入就能接管。重播后点「返回我的试用」找回自己的版本。

[工作流程](SKILL.md) · [小图分镜](references/storyboard.md) · [播放控制器](assets/scene.js)

## 作品集中的例子

[Wolfly 的作品页](https://wolfly.online/projects/) 保留多种试用方式。下面是可亲手验证的动作，网页上的旧版卡片与仓库里的新版模板分别维护。

| 项目 | 可以做什么 |
| --- | --- |
| [WolfDiff](https://wolfly.online/projects/#wolfdiff) | 点目录，两版一起定位。选择要保留的版本。 |
| [唱会](https://wolfly.online/projects/#canto) | 选一句，切换到 0.75 倍速。也可以从本机选一首歌，设置 A/B 循环。 |
| [Spark](https://wolfly.online/projects/#spark) | 写一句想法，换一个项目模板，改任务并勾掉第一项。 |
| [随手工作台](https://wolfly.online/projects/#workbench) | 搜「复盘」，打开原文，返回后把它置顶。 |
| [WolfPeek](https://wolfly.online/projects/#showcase) | 挑选上面任一小样，换标题，下载独立的 HTML 文件。 |

网页里的 WolfPeek 导出工具提供三种现成示例。分析自己的仓库和编写新演示需要在 Codex 中运行 Skill。网页里的 Spark 使用本地模板，唱会使用合成语音。没有后台模型调用。

## 安装

将仓库放入 Codex 的用户技能目录。在默认设置下可以这样安装。

```sh
git clone https://github.com/wolflyyyyyy/wolfpeek.git ~/.codex/skills/wolfpeek
```

Windows PowerShell 可以用下面这行。

```powershell
git clone https://github.com/wolflyyyyyy/wolfpeek.git "$HOME/.codex/skills/wolfpeek"
```

如果设置了 CODEX_HOME，使用该目录下的 skills/wolfpeek。在新会话中打开要展示的项目，输入以下请求。

> 用 $wolfpeek 看这个项目。选出访客自己试一次就能理解的功能，做成一段会自己演一遍、能随时接管和重播的交互演示。保留原产品的视觉风格，给我一份能离线打开的 HTML。

## 工作方式

1. 读源码和说明，核实可以演示的能力。
2. 比较最多三个候选。优先能消除实际麻烦、结果能看见或听见的操作。
3. 按缩略图尺寸重新构图，编排输入、操作和结果。展示后停住，允许访客改输入、再试一次。
4. 复用实际组件或交互方式，适配鼠标、触屏、键盘和减少动态效果。
5. 在目标页面和独立文件里验证，报告用到的真实功能、样例和限制。

直接打开 [assets/interactive.html](assets/interactive.html) 可以离线体验示例。构建自己的卡片时，可复用 [peek.css](assets/peek.css)，给外层容器加上 `peek` 类。默认悬停放大 2.8%，上移 3px，可用 `--peek-scale` 和 `--peek-rise` 调整。

## 验证示例

在仓库目录安装 Playwright 和 Chromium 后运行验收脚本。已有本地 Chrome 时也可以设置环境变量 CHROME_CHANNEL=chrome。

```sh
npm install --no-save playwright
npx playwright install chromium
node scripts/check.mjs
```

测试覆盖桌面、触屏宽度、减少动态、暂停继续、键盘接管、重播恢复与不同输入。只看示例无需安装任何依赖。修改 scene.js 或 peek.css 后，请一并更新单文件示例内联的相应代码。

## 发布前

只使用允许公开的样例。检查生成文件中是否包含凭据、内部系统地址或个人素材。做成单文件会把样例直接嵌进网页，访客能查看源代码。

[Wolfly](https://wolfly.online/)
