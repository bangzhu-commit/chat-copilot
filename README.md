<div align="center">

# 🎙️ 把天聊下去

**你的 AI 对话副驾驶**

实时听你说话，帮你识别问题、洞察风险、想清楚下一句。

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-blue.svg)](LICENSE)

</div>

---

你有没有过这样的时刻——直播时嘉宾话音刚落，脑子突然一片空白；销售谈判里客户刚抛出价格异议，你还没来得及判断风险；求职面试时 HR 问完一个问题，你知道要回答，但一时想不起该按什么结构讲；内部 AI 应用比赛里选手讲完项目，评委还没来得及判断证据和风险；线上相亲聊到一半，对方只回了几个字，你不知道该怎么自然接下去。

**「把天聊下去」** 就是为这些时刻而生的。它实时监听对话内容，用 AI 帮你生成场景化提示——你只需要瞄一眼屏幕，就知道下一句该追问什么、该补什么事实、哪里有风险。

不是替你编话术，不是替你编经历，而是帮你 **把天聊下去**。

![浅色工作台：选择场景并开始对话](screenshots/demo.png)

## ✨ 核心功能

| 功能 | 说明 |
|------|------|
| 🗣️ **实时语音转写** | 基于豆包 Seed-ASR 2.0 大模型，高精度中文语音实时转文字 |
| ⚡ **双层实时转写** | 识别中的文字先在右侧即时显示；分句和说话人确认后，再替换为带角色的正式记录 |
| 🧑‍🤝‍🧑 **发言人标签** | 结合 ASR speaker 信息和开场内容自动判断场景角色；不确定时保持未指定，也可下拉修改或一键交换前两位角色 |
| 💡 **AI 场景提示** | 检测到说话停顿后自动生成追问、洞察或回答提示，也支持手动触发（`Cmd+Enter`） |
| 🔎 **深度追问** | 支持手动触发和自动触发，基于最近一轮完整表达生成回扣、反差、澄清和风险问题 |
| 🧠 **长采访记忆** | 直播主持、访谈采访会保留近期原文和滚动记忆，减少长对话中前后断裂 |
| 🎭 **9 种场景模式** | 直播主持 / 访谈采访 / 招聘面试（面试官） / 求职面试 / 销售谈判 / 相亲约会 / AI 应用评审 / 口播录制 / 培训教学 |
| ⚙️ **自定义指令** | 场景模式不够用？直接写你自己的 Prompt |
| 📁 **资料上传** | 上传节目提纲、嘉宾资料、客户背景、简历/JD、相亲资料或比赛项目卡（.txt / .md），AI 会结合内容给出更贴合的提示 |
| 🧭 **面试后复盘** | 求职面试场景支持基于完整转写生成问题清单、薄弱项和下一轮准备清单 |
| 🏁 **评审评分表** | AI 应用评审场景支持基于完整转写和项目资料生成参考评分表，供评委复核 |
| 📦 **会后复盘导出** | 汇总转写、AI 提示和会话信息，生成 AI 整理稿并打包导出 Markdown 与 JSON；整理失败时保留基础导出 |
| 🎨 **浅色对话工作台** | 精简顶栏、固定追问操作区、浅桃色深度问题；支持标准/大字阅读和问题置顶 |
| ✍️ **共驾标注** | 在转写里框选任意一段原话就地写下想法；记下即置顶，作为「使用者关注点」带进出题，AI 顺着你标的方向问 |

## 🎯 适用场景

### 🎙️ 直播 / 播客主持
嘉宾说完一段话，屏幕上立刻出现追问建议。你不再需要低头翻提纲，对话自然地往下走。

### 🎤 访谈 / 采访
记者、内容创作者的深度访谈助手。AI 从受访者的回答中捕捉值得深挖的细节，帮你追出好故事。

### 👔 招聘面试（面试官）
候选人回答完，AI 用 STAR 法则帮你找到模糊的部分——哪里该追数据、哪里该追细节，面试效率翻倍。

### 🧑‍💼 求职面试
HR 问完问题，AI 帮候选人识别考察点，提示 STAR/CAR/PAR 回答结构，并从上传的简历、JD、项目资料里找到可用素材。它不会替你编造经历，只做结构和证据提醒。

### 🤝 销售谈判
客户表达需求、预算、竞品或价格异议时，AI 会基于 SPIN、MEDDICC、BATNA/ZOPA 和原则式谈判，生成事实洞察、风险点、推荐动作和谈判提醒。

### 💬 相亲约会
线上语音相亲、初次约会前演练或相亲后回顾时，AI 帮你缓解冷场、接住对方情绪、自然追问和提醒边界。它不做 PUA，不诱导隐私，也不帮你编造人设。

### 🏁 AI 应用评审
公司内部 AI 应用比赛、Demo Day 或项目复赛中，AI 帮评委记录事实、整理亮点、识别疑点、准备追问，并在项目结束后生成参考评分表。它只做评审助理，不直接决定名次。

### 📹 口播录制
一个人对着镜头讲，AI 充当你的编导——提示你补充案例、加个类比、转到下一个要点。

### 📚 培训 / 教学
讲师讲完一段知识点，AI 从学员视角生成可能的提问——哪里没讲清楚、哪里需要举例、哪里值得延伸。

## 🚀 快速开始

### 前提条件

- **Node.js v18+**（[下载](https://nodejs.org/) 或 `brew install node`）
- **Chrome 浏览器**（麦克风兼容性最好）
- **OpenRouter API Key**（[获取](https://openrouter.ai/keys)）— 用于 AI 场景提示生成
- **火山引擎凭证**（[获取](https://console.volcengine.com/speech/app)）— 用于语音识别

### 三步启动

```bash
# 1. 克隆并安装
git clone https://github.com/bangzhu-commit/chat-copilot.git
cd chat-copilot
npm install

# 2. 配置 API 密钥
cp .env.example .env
# 编辑 .env，填入你的 Key（见下方「配置说明」）

# 3. 启动
npm start
```

打开浏览器访问 **http://localhost:3000** ，点击「开始」，开聊。

> 📖 更详细的安装步骤（含 API 申请教程）请参考 [同事安装指南.md](同事安装指南.md)

### 分享给同事

直接发送 [最新版源码 ZIP](https://github.com/bangzhu-commit/chat-copilot/archive/refs/heads/main.zip) 和 [安装指南](同事安装指南.md) 即可，同事无需安装 Git。解压后安装 Node.js，复制 `.env.example` 为 `.env`、填入自己的模型和语音识别凭证，再运行 `npm ci` 和 `npm start`。macOS 也可双击 `启动.command`。

公开下载包不包含 API 密钥、依赖目录或会话记录。每台电脑的 `localhost:3000` 只代表它自己的本地服务，不能把你电脑上的这个地址当成同事可用的网址。

如果需要“打开链接就能用”，可以另行部署带 HTTPS、WebSocket 和登录保护的共享服务，并设置用量限制；当前 GitHub 仓库提供的是本地运行版本。

## 🏗️ 技术架构

```
┌─────────────┐     WebSocket      ┌──────────────┐     WebSocket     ┌──────────────────┐
│  浏览器前端   │ ◄──────────────► │  Node.js 后端  │ ◄──────────────► │  豆包 Seed-ASR 2.0 │
│  (录音+显示)  │    PCM 音频流      │  (Express)    │   二进制协议       │  (语音识别)         │
└─────────────┘                    └──────┬───────┘                    └──────────────────┘
                                          │ HTTP POST
                                          ▼
                                   ┌──────────────┐
                                   │  OpenRouter   │
                                   │  (LLM API)   │
                                   └──────────────┘
```

- **前端**：原生 HTML/CSS/JS，AudioWorklet 采集 16kHz PCM 音频流
- **后端**：Node.js + Express + WebSocket，负责 ASR 协议转换和 LLM 调用
- **语音识别**：火山引擎豆包 Seed-ASR 2.0 大模型，服务端实时转写；请求开启分句和说话人信息，并在前端做重复过滤和短片段合并
- **AI 场景提示**：兼容 OpenAI Chat Completions 格式，可接 OpenRouter、302.AI 或模型官方接口

## ⚙️ 配置说明

编辑项目根目录的 `.env` 文件：

```bash
# ── LLM 配置（必填）──────────────────────
LLM_API_KEY=sk-your-api-key-here          # OpenRouter API Key
LLM_ENDPOINT=https://openrouter.ai/api/v1/chat/completions  # API 地址
LLM_MODEL=deepseek/deepseek-chat          # 模型选择
LLM_MODEL_FAST=                            # 可选：普通追问模型，留空沿用 LLM_MODEL
LLM_MODEL_DEEP=                            # 可选：深度追问模型，留空沿用 LLM_MODEL
LLM_MODEL_RECAP=                           # 可选：复盘模型，留空沿用 LLM_MODEL
LLM_REASONING_FAST=                        # OpenRouter 可选：普通追问/滚动记忆思考力度
LLM_REASONING_DEEP=                        # OpenRouter 可选：深度追问思考力度
LLM_REASONING_RECAP=                       # OpenRouter 可选：复盘/评分思考力度
LLM_DEEP_MAX_TOKENS=700                    # 深度追问总输出预算，开启推理后可能需要提高
LLM_TIMEOUT_MS=60000                       # 单次模型请求超时

# ── 火山引擎 ASR 配置（必填）──────────────
ASR_APP_ID=your-app-id-here               # 火山引擎 APP ID
ASR_ACCESS_TOKEN=your-access-token-here   # 火山引擎 Access Token

# ── 追问触发参数（可选，一般不用改）────────
SILENCE_THRESHOLD=2000    # 停顿多久触发追问（毫秒）
MIN_INTERVAL=20000        # 两次追问最小间隔（毫秒）
MIN_TEXT_LENGTH=50        # 触发追问的最小新增文本量（字）
LONG_CONTEXT_MEMORY_ENABLED=true # 直播/访谈长对话记忆；设为 false 可减少后台调用
```

`LLM_REASONING_*` 仅对 OpenRouter 生效，留空时不发送思考力度参数。仅填写所选模型支持的等级；实时追问可减少思考以降低等待时间，深度追问可单独提高。多数推理模型的思考与正文共用 `max_tokens`，预算过小可能造成正文截断或为空，可提高 `LLM_DEEP_MAX_TOKENS`。参数支持情况见 [OpenRouter 官方说明](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)。

**LLM 模型推荐**：

| 模型 | 特点 |
|------|------|
| `deepseek/deepseek-chat` | 便宜、中文好、推荐默认使用 |
| `openai/gpt-4o-mini` | 快速、质量高 |
| `openai/gpt-4o` | 最高质量，价格较高 |
| `claude-sonnet-4-6` | 长上下文和深度追问表现好；具体名称以服务商为准 |

> 💡 LLM 接口兼容任何 OpenAI 格式的 API。除了 OpenRouter，你还可以使用：
> - **302.AI** — 国内中转站，支持主流模型，访问稳定
> - **硅基流动（SiliconFlow）** — 国产模型聚合平台
> - **OpenAI 官方** / **Azure OpenAI** — 直连
> - 任何兼容 OpenAI Chat Completions 格式的服务
>
> 只需修改 `.env` 中的 `LLM_ENDPOINT` 和 `LLM_API_KEY` 即可切换。

## 📁 上传资料模板

销售谈判建议上传：

```markdown
客户/嘉宾：姓名、角色、公司、权限范围
我方目标：希望达成什么下一步
底线：价格、交付、付款、不可承诺事项
方案：产品卖点、案例、报价区间
已知信息：痛点、预算、竞品、历史沟通
```

求职面试建议上传：

```markdown
目标岗位：岗位 JD 和关键要求
候选人资料：简历、项目经历、优势
重点素材：想强调的项目、数据、协作角色
表达边界：不能夸大的经历、还没做过的能力
目标公司：业务、产品、面试岗位背景
```

相亲约会建议上传：

```markdown
对方基本信息：职业、城市、兴趣、介绍人提供的信息
自己想展示的真实信息：兴趣、生活方式、价值观
本次目标：轻松认识、判断是否继续约、了解生活节奏
禁区：不想聊的话题、不要显得太功利的问题
```

AI 应用评审建议上传：

```markdown
项目名称：
解决的问题：面向谁，为什么重要
核心功能：最重要的 3 个功能
AI 用在哪里：问答、总结、生成、识别、检索或自动化
当前完成度：Demo、可试用、已上线或稳定使用
效果证据：数据、案例、使用反馈、节省时间
风险和边界：隐私、权限、错误输出、成本和安全
评委关注点：希望评委重点看什么
```

## 🎭 场景模式说明

| 模式 | 适用场景 | Prompt 策略 |
|------|---------|------------|
| 🎙️ 直播主持 | 直播、播客 | 观众视角追问，衔接上下文，不打断好话题 |
| 🎤 访谈采访 | 记者、内容创作 | 追细节、追故事，避免封闭式问题 |
| 👔 招聘面试（面试官） | HR、面试官 | STAR 法则追问，追数据和量化结果 |
| 🧑‍💼 求职面试 | 候选人、面试准备 | 识别问题意图，提示回答结构、素材和风险 |
| 🤝 销售谈判 | 销售、商务、续约 | 识别事实、风险、推荐动作和谈判提醒 |
| 💬 相亲约会 | 线上语音相亲、约会演练、相亲后回顾 | 破冰、共鸣、追问、自我披露、转场和边界提醒 |
| 🏁 AI 应用评审 | 内部比赛、Demo Day、项目复赛 | 记录证据、识别疑点、生成追问和参考评分表 |
| 📹 口播录制 | 自媒体录制 | 引导展开论述，补充案例和类比 |
| 📚 培训教学 | 讲师、培训 | 模拟学员视角，追问不清楚的概念 |
| ⚙️ 自定义 | 任意场景 | 你写什么 Prompt 就用什么 |

## 🔎 深度追问

### 工作台操作

- 顶部选择场景、上传背景资料、开始或停止录音；首次打开可直接选择常用场景。
- 左栏底部保留普通追问、深度追问和自动深度开关。深度问题以浅桃色背景、DEEP 标签和依据区分。
- 每条问题可点击勾选图标标记已用、点击图钉置顶；置顶内容集中展示，标记会写入复盘 JSON。
- 右上角「设置」提供麦克风选择、阅读字号和当前模型信息；模型由服务端配置，此处只展示。
- 右上角「更多操作」提供复盘包导出、清空转写，以及对应场景的面试复盘或评分表。
- 场景、阅读字号和自动深度偏好保存在当前浏览器。仅点击「开始」后申请麦克风权限；对话记录仍需导出保存。

普通追问用于快速接话、救场和顺着聊；深度追问用于等对方说完一整段后，发现更值得追的回扣点、反差点、澄清点和风险点。

- **手动深度追问**：点击「深度追问」即可基于最近一轮完整表达生成问题。
- **自动深度追问**：打开「自动深度」后，系统会在说话人切换或长停顿后判断是否生成，默认关闭，避免刷屏。
- **第一版支持场景**：直播主持、访谈采访、AI 应用评审、销售谈判、招聘面试（面试官）。
- **质量门槛**：模型先给候选和置信度，应用再检查重复、证据、泛化问题和孤立术语，最后最多展示 1 条；没有合格问题时会明确不出题。
- **上下文新鲜度**：最近表达超过约 90 秒时，自动深度不会调用模型；手动触发会先要求确认，避免拿旧内容硬追问。
- **输出边界**：不硬造反差，不把普通问题伪装成深度问题；没有说话人信息时，只按最近上下文生成。

## ✍️ 共驾标注

AI 出题不该是单向广播。在转写里框选一段原话，写下你此刻的想法，这条标注就会置顶，并在下一次出题时以「使用者关注点」交给模型——人按住方向，AI 顺着走。

- **框选即写**：用鼠标框选右栏任意一段原话（包括还在识别中的草稿），选区下方就地弹出输入框，自动聚焦。
- **快捷键**：`Enter` 记下，`Shift+Enter` 换行，`Esc` 取消；不写字直接记下就是「只划重点」。
- **记下即置顶**：写在转写顶部的黄色标注区，最多 5 条；满 5 条后新标注照常保存但不置顶，会提示一句。
- **影响出题**：置顶标注带进普通追问和深度追问的提示词。没有任何标注时，发给模型的内容与之前完全一致。
- **可维护**：每条标注可改、取消置顶、删除；点标注里的原话会跳回转写中对应的那一句并闪一下。
- **进复盘包**：导出的 `review.md` 多一节「我的现场标注」，AI 会后整理也会优先回应这些标注。
- **不打扰现场**：写标注期间草稿照常更新，新句子不会把输入框顶走；写了字误点外面也不会丢。

颜色上新开一种荧光笔黄（`--note-tint`），只给使用者自己写的东西，与品牌青蓝、深度追问的蜜桃分开。规则集中在 `public/conversation-notes.js`，浏览器和 `server.js` 共用一份，测试在 `tests/conversation-notes.test.js`。

## 🧠 长采访记忆与转写速度

直播主持和访谈采访使用两层转写：右侧会先出现带「识别中」标识的实时草稿，随后由 ASR 分句和说话人识别替换成正式记录。因此，正式记录略晚于草稿是正常的，但用户不需要等待才能看到文字。

这两个场景的普通追问会带入最近约 12,000 字原文；当转写累计约 12 个分句或 3,600 字时，系统会在后台整理一份角色化记忆，保留已知事实、变化、未展开线索和待核对点。深度追问也会使用这份记忆。

滚动记忆会增加低频 LLM 调用。它只在直播主持和访谈采访启用，且不会阻塞正在生成的追问；更看重成本时，在 `.env` 中设置 `LONG_CONTEXT_MEMORY_ENABLED=false` 即可关闭。

## 📦 会后复盘导出

有会话内容后，点击「导出复盘包」，应用会整理本次转写、AI 提示卡片、已采用标记与会话信息，并尝试调用复盘模型生成整理稿。下载的 ZIP 包含 `review.md` 和 `data.json`，便于复核原话、整理节目素材或继续交给其他工具处理。

复盘模型可通过 `LLM_MODEL_RECAP` 单独配置；未配置时沿用 `LLM_MODEL`。如果 AI 整理失败，仍可导出基础记录。导出包包含对话原文，请按资料的授权范围保存和分享；AI 整理结果需要人工核对。

## 🧩 输出示例

销售谈判：

```text
[事实] 对方说预算审批要经过财务
[风险] 还没确认最终决策人
[推荐] 追问这次采购的成功标准
[谈判] 降价前先换付款周期或案例授权
```

求职面试：

```text
[问题] HR 在问项目中你的真实贡献
[考察点] 判断执行力和协作边界
[结构] 用 STAR 讲背景、行动、结果
[素材] 可引用简历里的转化率提升项目
[风险] 不要泛讲团队成果，补个人动作
```

相亲约会：

```text
[共鸣] 先接住对方刚下班的疲惫感
[破冰] 可以聊今天有没有一件小事还不错
[追问] 爬山一般喜欢风景线还是挑战路线
[自我披露] 也分享你周末放松的一种方式
[边界] 收入房产前任先别问，改聊生活节奏
```

AI 应用评审：

```text
[证据] 选手展示了真实使用场景和目标用户
[疑点] 暂未说明上线人数和节省时间数据
[追问] 目前效果是否有真实用户反馈支撑
[风险] 涉及客户数据时需说明权限和脱敏方式
[亮点] 项目聚焦高频内部流程，有复用潜力
```

深度追问：

```text
DEEP [反差] 你刚才说已上线，为什么效果数据还只是估算？
依据：前面提到“已上线”，后面又说“没有系统埋点”。

DEEP [澄清] 这个“用户反馈不错”具体来自多少人？
依据：只出现了口头评价，没有样本量或使用频次。
```

## ❓ 常见问题

**Q：一直显示"连接中"，卡住不动？**
> 检查 `.env` 里的 ASR 密钥是否正确。确认火山引擎后台已开通「流式语音识别模型2.0」并完成实名认证。

**Q：LLM 报错 403？**
> 检查服务商返回的错误详情、密钥权限和账号所在地区的模型可用范围，再将 `LLM_MODEL` 或对应任务模型改为账号可调用的模型。模板中的模型 ID 是示例，不保证所有账号均可访问。

**Q：没有声音 / 不转写？**
> 检查 Chrome 是否授权了麦克风权限（地址栏左边的锁图标 → 网站设置 → 麦克风 → 允许）。

**Q：追问或洞察质量不够好？**
> 尝试切换场景模式，或使用「自定义」模式编写更具针对性的 Prompt。也可以上传节目提纲、客户资料、简历/JD、相亲资料或比赛项目卡，让 AI 有更多上下文。

**Q：可以用其他语音识别服务吗？**
> 目前仅支持火山引擎豆包 Seed-ASR。如果你想接入其他 ASR，需要修改 `server.js` 中的 WebSocket 协议部分。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

无论是 bug 修复、新场景模式、UI 改进，还是接入新的 ASR 服务——所有贡献都欢迎。

```bash
# Fork → Clone → Branch → Code → PR
git checkout -b feature/your-feature
```

## 📄 License

自引入新许可的提交起，本项目的原创代码与文档采用 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)，源码可见。此前按 [MIT](https://github.com/bangzhu-commit/chat-copilot/blob/90ae2a7788532e41633574ccd27fcca10eeaf361/LICENSE) 发布的版本继续适用原许可。

独立开发者可以按第 2(c) 条使用 Claude 或 Claude Code 开发自己的项目。第 2(a) 条排除的主体包括 Anthropic、其关联方及代表它们行事的人员。使用这些工具不会授予 Anthropic 留存本项目内容、用其训练或评测模型等权利。上传前请核对服务的数据处理条款。

Lucide 和源自 Feather 的图标沿用[各自的 ISC 或 MIT 许可](public/icons-LICENSE)。第三方依赖与其他第三方素材仍按各自原许可使用。

---

<div align="center">

# Chat Copilot — AI-Powered Conversation Assistant

**Real-time speech recognition + scenario-aware AI cues for interviews, sales calls, dating conversations, AI judging assistance, live hosting, and training.**

</div>

## What is this?

**Chat Copilot** (把天聊下去) is an open-source AI conversation co-pilot. It listens to your conversation in real time, transcribes speech to text, and generates scenario-aware cues — follow-up questions, sales insights, interview answer prompts, dating conversation cues, AI judging notes, and post-interview reviews.

Whether you're hosting a live stream, conducting an interview, running a job interview, taking a job interview, negotiating with a customer, judging an internal AI app competition, preparing for a dating conversation, recording a video, or teaching a class, Chat Copilot acts as your invisible assistant that keeps the dialogue moving.

## Features

- 🗣️ **Real-time Speech-to-Text** — Powered by ByteDance's Seed-ASR 2.0 (Chinese language)
- 🧑‍🤝‍🧑 **Speaker Labels** — Keeps role mapping visible, maps ASR speakers to scene roles, and lets users correct the role once when needed
- 💡 **Scenario-Aware Cues** — Auto-triggered on speech pauses, or manually via `Cmd+Enter`
- ⚡ **Two-Layer Live Transcript** — Shows interim text immediately, then replaces it with a speaker-attributed final turn
- 🧠 **Long Interview Memory** — Live host and interview modes combine recent transcript with a rolling factual memory
- 🎭 **9 Scene Modes** — Live hosting, interviews, interviewer mode, candidate mode, sales negotiation, dating, AI judging, video recording, and training
- ⚙️ **Custom Prompts** — Write your own system prompt for any scenario
- 📁 **Material Upload** — Upload show notes, guest bios, customer context, resumes, job descriptions, dating context, or project cards
- 🧭 **Post-Interview Review** — Candidate mode can generate a question list, weak spots, and next-round prep checklist
- 🎨 **Light Conversation Workspace** — Compact toolbar, fixed question actions, peach deep-question highlights, pinned questions, and adjustable reading size
- **Settings and Menus** — Microphone selection, actual model information, scene-specific reviews, and recap export. Microphone access starts only after pressing Start.

## Quick Start

```bash
git clone https://github.com/bangzhu-commit/chat-copilot.git
cd chat-copilot
npm install
cp .env.example .env
# Edit .env with your API keys
npm start
```

Open **http://localhost:3000** in Chrome.

### Sharing

Send the [latest source ZIP](https://github.com/bangzhu-commit/chat-copilot/archive/refs/heads/main.zip) and the [installation guide](同事安装指南.md). Git is not required. Each user installs Node.js, copies `.env.example` to `.env`, provides their own LLM and ASR credentials, and runs `npm ci` then `npm start`. macOS users can also use `启动.command`.

The public package contains no API keys or conversation records. `localhost:3000` refers to each computer. A shared browser-only service requires separate deployment with HTTPS, WebSocket support, authentication, and usage limits.

OpenRouter users can set `LLM_REASONING_FAST`, `LLM_REASONING_DEEP`, and `LLM_REASONING_RECAP` separately. Leave them empty to use model defaults, and only set supported effort levels. `LLM_DEEP_MAX_TOKENS` controls the deep-question output budget; reasoning may share this budget with visible output.

### Requirements

- Node.js 18+
- [OpenRouter](https://openrouter.ai/keys) API Key (for LLM)
- [Volcengine](https://console.volcengine.com/speech/app) credentials (for ASR — Chinese speech recognition)

> **Note:** The ASR component currently supports Chinese (Mandarin) only. The LLM can generate suggestions in any language if you customize the prompt.

## Scene Modes

| Mode | Use Case | Strategy |
|------|----------|----------|
| 🎙️ Live Host | Streams, podcasts | Audience-perspective questions, context-aware |
| 🎤 Interview | Journalism, content creation | Dig for details and stories, open-ended questions |
| 👔 Recruitment (Interviewer) | HR, hiring managers | STAR method follow-ups, quantified results |
| 🧑‍💼 Candidate Interview | Job candidates | Detect question intent, suggest answer structure and resume-backed evidence |
| 🤝 Sales Negotiation | Sales, business development, renewals | Facts, risks, next moves, and negotiation reminders |
| 💬 Dating | Online dating calls, first-date practice, post-date review | Icebreakers, empathy, follow-ups, self-disclosure, transitions, and boundaries |
| 🏁 AI Judging | Internal AI app competitions, demo days | Evidence, risks, follow-up questions, and reference scorecards |
| 📹 Recording | Solo video content | Expand arguments, add examples and analogies |
| 📚 Training | Teachers, trainers | Simulate student questions, clarify concepts |
| ⚙️ Custom | Anything | Your prompt, your rules |

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS, AudioWorklet for 16kHz PCM capture
- **Backend**: Node.js + Express + WebSocket
- **ASR**: ByteDance Seed-ASR 2.0 (via Volcengine)
- **LLM**: OpenRouter (compatible with any OpenAI-format API)

## License

Starting with the commit introducing [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE), the project's original code and documentation are source-available under that license. Earlier [MIT releases](https://github.com/bangzhu-commit/chat-copilot/blob/90ae2a7788532e41633574ccd27fcca10eeaf361/LICENSE) retain their original terms.

Independent developers may use Claude or Claude Code for their own projects under Section 2(c). Section 2(a) excludes Anthropic, its affiliates and others acting on their behalf. Tool use grants Anthropic no rights to retain, train on, evaluate on or otherwise use the licensed work. Check the service’s data handling terms before uploading it.

Lucide and Feather-derived icons retain their [ISC and MIT notices](public/icons-LICENSE). Third-party dependencies and other third-party materials retain their own licenses.
