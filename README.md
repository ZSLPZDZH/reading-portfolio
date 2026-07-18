# 阅读档案 · Reading Portfolio

> 把飞书知识库里的长期阅读积累，转化为可浏览、可分类探索、可持续更新的个人阅读档案。

[在线体验](https://reading-portfolio-two.vercel.app) · [浏览知识领域](https://reading-portfolio-two.vercel.app/domains)

![阅读档案首页](docs/assets/reading-portfolio-home.png)

## 这是什么

Reading Portfolio 是阿杰的个人阅读档案网站。它将飞书「阅读-知识库」中的笔记同步为 MDX 内容，再通过 Next.js 生成快速、稳定的静态页面。

这里不只是书单，而是一张持续生长的知识地图：从商业、哲学和心理学，到经济学、科技、文学与中国传统思想，每篇笔记都保留核心观点、个人分析和学习所得。

## 核心体验

- **知识版图**：按领域组织大量笔记，快速发现感兴趣的主题。
- **精选阅读**：从完整档案中挑选值得优先阅读的内容。
- **沉浸阅读**：简洁的暗色界面，专注于长文和思考本身。
- **持续同步**：飞书负责日常写作，仓库负责版本化与发布。
- **静态生成**：内容在构建阶段生成，访问快，也便于部署。

## 内容如何流动

~~~mermaid
flowchart LR
  A["飞书阅读知识库"] -->|lark-cli 同步| B["MDX 内容快照"]
  B -->|Next.js 构建| C["静态阅读网站"]
  C -->|Vercel 部署| D["公开访问"]
~~~

`npm run sync` 采用增量同步：已存在的 MDX 文件会跳过，只拉取新增笔记。同步前需在本机安装并登录 `lark-cli`。

## 本地运行

~~~bash
npm ci
npm run dev
~~~

打开 [http://localhost:3000](http://localhost:3000)。

常用命令：

| 命令 | 用途 |
| --- | --- |
| `npm ci` | 按锁文件安装可复现的依赖 |
| `npm run dev` | 启动本地开发环境 |
| `npm run sync` | 从飞书增量同步新增笔记 |
| `npm run lint` | 检查代码质量 |
| `npm run build` | 验证 production build |
| `npm run start` | 启动已构建的 production server |

## 技术栈

- Next.js 16（App Router、静态生成）
- TypeScript
- Tailwind CSS 4
- MDX、`gray-matter`
- Vercel
- 飞书知识库、`lark-cli`

## 项目结构

~~~text
content/notes/        飞书同步生成的 MDX 笔记
docs/assets/          README 使用的长期视觉资产
scripts/              飞书同步脚本
src/app/              页面与路由
src/components/       页面组件
src/lib/notes.ts      内容读取、分类与统计
~~~

## 更新与发布

~~~bash
npm run sync
npm run lint
npm run build
npx vercel --prod
~~~

`npm run sync` 依赖已完成认证的 `lark-cli`；部署依赖已完成认证的 Vercel CLI。

## 数据、隐私与版权

- 飞书知识库是日常编辑源，`content/notes/` 是构建网站所需的内容快照。
- 仓库不包含飞书账号凭据；认证信息应保留在本地环境中。
- 读书笔记是个人理解与评论，不替代原书内容。
- 当前仓库未声明开源许可证。除非另有说明，代码与内容不授予复制、修改或再分发许可。

## 相关链接

- [在线网站](https://reading-portfolio-two.vercel.app)
- [使用手册（飞书）](https://ecnurcfxtmqo.feishu.cn/docx/WbetdaceioC4Hnx84rBcitXknWi)
