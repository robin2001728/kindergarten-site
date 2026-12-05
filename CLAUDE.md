# 幼儿园官网：项目规则

- 定位：展示 + 在线报名。技术：React + Vite + TypeScript（pnpm）。
- 内容大纲：`docs/site-outline.md`（开始工作前先读）。

## 设计技能（本项目专用，2026-12-05 用户确定）

本项目只用项目级安装的 ai-design-skills，**不使用**羽毛球馆项目的 UI 组件库（Watermelon、Bencho 等 CSS 风格）。

| 来源 | 安装位置 | 用途 |
|---|---|---|
| [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) | `.claude/skills/landing-page-design`、`.claude/skills/figma-designer` | 官网页面结构、转化文案、SEO 和全部视觉规则；在 Figma 出稿 |
| [Owl-Listener/ai-design-skills](https://github.com/Owl-Listener/ai-design-skills) | `.claude/settings.json` 里项目级启用 6 个插件（市场名 `ai-design-skills`） | 对话交互、AI 行为、评估、提示词等，本项目如做 AI 客服 / 咨询机器人时用 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)（MIT，v2.5.1，2026-12-05 部署） | 项目级插件 `taste-skill@taste-skill`，市场指向本地副本 `design/taste-skill-src` | 技能名 `design-taste-frontend`：反"AI 模板感"的整站视觉与版式，带真实浏览器检查器和完工检查 |

**taste-skill 注意事项**：
- 技能激活后会注册 **Stop 钩子**，每次结束回复前运行 `scripts/gate.mjs` 做完工检查（最长 600 秒），不通过会阻止结束。
- 脚本会启动无头 Edge，并联网下载 CC 授权照片（Wikimedia、Picsum）、图标（jsdelivr）和 Google Fonts；Google Fonts 在国内不稳定，上线前改为本地托管。
- 工作文件写在项目内 `.taste-skill/`。
- 它的"授权替代照片"可能含人物：**儿童照片仍须家长授权**，替代图只用环境、物品类，不用儿童人像。

源码副本在 `design/ai-design-skills-src/`，只作参考，不要在里面运行脚本。

### 视觉规则优先级

> **2026-12-05 用户要求：Claude 不要自己设计。** 所有视觉、版式、配色、插画、动效、页面结构都交给 taste-skill（`design-taste-frontend`）和 ai-design-skills（`landing-page-design` 等）的流程与规则产出；Claude 只负责调用技能、按技能结果实现、做功能和内容核对。两个技能规则冲突、或技能没有覆盖的设计问题，先问用户，不自行决定。

1. 用户的明确要求
2. taste-skill 与 `landing-page-design`：页面结构、文案、字体、字号、间距、圆角、边框与背景、Hero、图标、动效、状态、上线要求
3. 框架默认值

品牌色由技能流程产出并经用户确认，不从羽毛球项目的组件库取。`design/mockups/style-compare/` 里的 A、B、C 三版是 Claude 自行设计的对比稿，已作废，不作为依据。

### 中文站补充

技能指定字体（Geist / Manrope / Poppins）不含中文字形，写成"技能字体 + 中文回退"，例如 `font-family: Manrope, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`，仍算一套字体。

### 内容规则

- 不编造事实（与技能 B8 一致）：园所数字、人名、费用、荣誉、食谱、评价缺失时用明确占位，标注"待园所提供"。
- 儿童真人照片需家长肖像授权，未取得前只展示环境。
- 状态不能只靠颜色区分，要有文字或图标；文字对比度达标。

### 更新技能

- elayadesign：在 `design/ai-design-skills-src/elayadesign-ai-design-skills` 里 `git pull`，再把 `skills/<技能名>` 复制覆盖到 `.claude/skills/`。
- Owl-Listener：`claude plugin marketplace update ai-design-skills`，再 `claude plugin update <插件名>@ai-design-skills --scope project`。
- taste-skill：在 `design/taste-skill-src` 里 `git pull`，再 `claude plugin marketplace update taste-skill` 与 `claude plugin update taste-skill@taste-skill --scope project`。不要运行它自带的 `install.sh`（会装到全局）。
