# WolfPeek

**把项目里最值得试的一步，放到访客手边。**

[试用 WolfPeek](https://wolfly.online/projects/#showcase) · [浏览四个作品小样](https://wolfly.online/projects/) · [查看技能说明](SKILL.md)

做完一个软件，我常常只剩下一张截图和一句「查看项目」。写到学歌软件时，我发现直接让人选一句、放慢、循环，比介绍播放器有多少功能清楚得多。

WolfPeek 是给 Codex 用的 Skill。它从现有项目里找出一个能亲手验证的操作，做成可嵌入作品集的小网页。演示框在鼠标靠近时轻轻放大，操作结果由访客决定。

[![WolfPeek 试用卡与四个产品小样](docs/preview.png)](https://wolfly.online/projects/#showcase)

## 先试一分钟

打开 [作品页](https://wolfly.online/projects/)，选一个动作试试。

| 项目 | 可以做什么 |
| --- | --- |
| [唱会](https://wolfly.online/projects/#canto) | 选一句，切换到 0.75 倍速。也可以从本机选一首歌，设置 A/B 循环。 |
| [Spark](https://wolfly.online/projects/#spark) | 写一句想法，换一个项目模板，改任务并勾掉第一项。 |
| [随手工作台](https://wolfly.online/projects/#workbench) | 搜「复盘」，打开原文，返回后把它置顶。 |
| [WolfPeek](https://wolfly.online/projects/#showcase) | 挑选上面任一小样，换标题，下载独立的 HTML 文件。 |

网页提供三种现成示例。分析自己的仓库和编写新演示需要在 Codex 中运行 Skill。网页里的 Spark 使用本地模板，唱会使用合成语音。没有后台模型调用。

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

> 用 $wolfpeek 看这个项目。选出访客自己试一次就能理解的功能，做成一张能嵌入作品集的交互卡。保留原产品的视觉风格，给我一份能离线打开的 HTML。

## 工作方式

1. 读源码和说明，核实可以演示的能力。
2. 比较最多三个候选。优先能消除实际麻烦、结果能看见或听见的操作。
3. 设计初始样例、第一次操作、可验证的结果。让访客改输入，再试一次。
4. 复用实际组件或交互方式，适配鼠标、触屏、键盘和减少动态效果。
5. 在目标页面和独立文件里验证，报告用到的真实功能、样例和限制。

直接打开 [assets/interactive.html](assets/interactive.html) 可以离线体验示例。构建自己的卡片时，可复用 [peek.css](assets/peek.css)，给外层容器加上 `peek` 类。默认悬停放大 2.8%，上移 3px，可用 `--peek-scale` 和 `--peek-rise` 调整。

## 发布前

只使用允许公开的样例。检查生成文件中是否包含凭据、内部系统地址或个人素材。做成单文件会把样例直接嵌进网页，访客能查看源代码。

[Wolfly](https://wolfly.online/)
