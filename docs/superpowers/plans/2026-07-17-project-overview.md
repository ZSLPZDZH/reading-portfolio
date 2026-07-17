# Reading Portfolio Project Overview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把仓库介绍改造成访客优先的产品入口，并让仓库元数据、页面文案与真实内容保持一致。

**Architecture:** README 负责解释产品价值和使用方式，`docs/assets/` 保存 README 的真实页面截图，页面代码只修正会持续过期的介绍文案。GitHub About 通过 `gh repo edit` 独立更新，不依赖代码推送。

**Tech Stack:** Next.js 16、TypeScript、MDX、Tailwind CSS、Playwright CLI、GitHub CLI

---

## 文件职责

- Modify: `README.md` — 产品价值、体验入口、内容流、本地运行和版权边界。
- Modify: `src/app/about/page.tsx` — 从内容数据动态展示笔记数量。
- Modify: `src/app/layout.tsx` — 使用长期有效的 SEO 标题、描述和站点地址。
- Create: `docs/assets/reading-portfolio-home.png` — README 使用的真实首页截图。
- Modify: GitHub repository metadata — Description、Website 和 Topics。

### Task 1: 修正会过期的页面介绍

**Files:**
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: 记录基线状态**

Run:

~~~powershell
npm ci
npm run lint
npm run build
~~~

Expected: dependencies install successfully; lint and production build exit with code 0.

- [ ] **Step 2: 将 About 页笔记数量改为内容驱动**

Replace `src/app/about/page.tsx` with:

~~~tsx
import Link from "next/link";
import { getStats } from "@/lib/notes";

export default function AboutPage() {
  const stats = getStats();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-[10px] tracking-[2px] uppercase text-[#555] mb-4">
        About
      </div>
      <h1 className="text-3xl font-light mb-8">关于</h1>

      <div className="space-y-6 text-[#d4d4d4] leading-[1.9]">
        <p>我是阿杰，UX 设计师出身，AI 爱好者。</p>
        <p>
          这个网站记录了我从 2025 年 2 月开始的阅读旅程。目前收录{" "}
          {stats.totalNotes} 篇阅读笔记，横跨商业、哲学、心理学、经济学、科技、文学等领域——每一篇都写下核心观点、深度分析和学习心得。
        </p>
        <p>
          我相信阅读的本质不是「读完」，而是「重构认知」。每本书都是一个思维模型，当你把足够多的模型编织在一起，看世界的方式会发生根本性的变化。
        </p>
        <p>这个档案，是我认知体系的可视化。</p>

        <blockquote className="border-l-3 border-[#e8c547] pl-4 text-[#888] italic mt-8">
          「专注、极致、口碑、快」
          <br />
          <span className="text-xs">— 雷军</span>
        </blockquote>
      </div>

      <div className="mt-12 pt-8 border-t border-[#222]">
        <Link
          href="/"
          className="text-xs text-[#888] hover:text-[#e8c547] transition-colors tracking-[1px] uppercase"
        >
          ← Back to Archive
        </Link>
      </div>
    </div>
  );
}
~~~

- [ ] **Step 3: 将 SEO 描述改为稳定口径并补齐站点 URL**

Replace the metadata object in `src/app/layout.tsx` with:

~~~tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://reading-portfolio-two.vercel.app"),
  title: "阿杰的阅读档案 · Reading Portfolio",
  description:
    "从飞书知识库持续同步的个人阅读档案，收录商业、哲学、心理学、经济学与科技等领域的读书笔记和思考。",
};
~~~

- [ ] **Step 4: 验证并提交页面文案**

Run:

~~~powershell
npm run lint
npm run build
git diff --check
git add -- src/app/about/page.tsx src/app/layout.tsx
git commit -m "fix(content): keep portfolio details current"
~~~

Expected: lint and build pass; commit contains only the two page files.

### Task 2: 重写产品优先的 README

**Files:**
- Modify: `README.md`

- [ ] **Step 1: 使用以下完整内容替换 README**

~~~~markdown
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
npm install
npm run dev
~~~

打开 [http://localhost:3000](http://localhost:3000)。

常用命令：

| 命令 | 用途 |
| --- | --- |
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
~~~~

- [ ] **Step 2: 校验 README 的内部路径和命令**

Run:

~~~powershell
$paths = @(
  "content/notes",
  "scripts/sync-feishu.mjs",
  "src/app",
  "src/components",
  "src/lib/notes.ts"
)
$missing = $paths | Where-Object { -not (Test-Path -LiteralPath $_) }
if ($missing) { throw "Missing README paths: $($missing -join ', ')" }
npm run lint
git diff --check
~~~

Expected: no missing paths, lint passes, and no whitespace errors.

### Task 3: 生成并验证真实首页截图

**Files:**
- Create: `docs/assets/reading-portfolio-home.png`

- [ ] **Step 1: 启动 production server**

Run:

~~~powershell
npm run build
npm run start
~~~

Expected: Next.js reports a local server at `http://localhost:3000`. Keep the process running in its terminal session.

- [ ] **Step 2: 用 Playwright CLI 捕获桌面首页**

Run in another terminal session:

~~~powershell
Get-Command npx | Out-Null
New-Item -ItemType Directory -Force -Path "docs/assets" | Out-Null
npx --yes --package @playwright/cli playwright-cli --session reading-portfolio open http://localhost:3000
npx --yes --package @playwright/cli playwright-cli --session reading-portfolio snapshot
npx --yes --package @playwright/cli playwright-cli --session reading-portfolio resize 1440 1100
npx --yes --package @playwright/cli playwright-cli --session reading-portfolio screenshot --filename docs/assets/reading-portfolio-home.png --full-page
npx --yes --package @playwright/cli playwright-cli --session reading-portfolio close
~~~

Expected: screenshot command creates a non-empty PNG at `docs/assets/reading-portfolio-home.png`.

- [ ] **Step 3: 视觉检查截图**

Inspect `docs/assets/reading-portfolio-home.png` and confirm:

- 页面标题、统计数据和知识版图文字清晰。
- 桌面布局没有横向溢出、内容遮挡或加载失败。
- 截图来自真实项目页面，没有浏览器工具栏或调试面板。

- [ ] **Step 4: 提交 README 与截图**

Run:

~~~powershell
git add -- README.md docs/assets/reading-portfolio-home.png
git commit -m "docs(readme): present the reading portfolio"
~~~

Expected: commit contains only README and its screenshot.

### Task 4: 补齐 GitHub About

**Files:**
- Modify: GitHub repository metadata for `ZSLPZDZH/reading-portfolio`

- [ ] **Step 1: 更新描述、网站和 Topics**

Run:

~~~powershell
gh repo edit ZSLPZDZH/reading-portfolio --description "飞书知识库驱动的个人阅读档案：用 Next.js 和 MDX 展示持续积累的读书笔记与知识版图。" --homepage "https://reading-portfolio-two.vercel.app" --add-topic reading-notes --add-topic knowledge-base --add-topic nextjs --add-topic typescript --add-topic mdx --add-topic feishu --add-topic vercel
~~~

Expected: GitHub CLI exits with code 0.

- [ ] **Step 2: 读取远程元数据验证结果**

Run:

~~~powershell
gh repo view ZSLPZDZH/reading-portfolio --json description,homepageUrl,repositoryTopics
~~~

Expected: description and homepage match the values above; all seven Topics are present.

### Task 5: 最终验证与交付

**Files:**
- Verify all changed files

- [ ] **Step 1: 运行完整验证**

Run:

~~~powershell
npm run lint
npm run build
git diff --check HEAD~2
git status --short
~~~

Expected: lint and build pass; no whitespace errors; only this plan file may remain uncommitted.

- [ ] **Step 2: 检查提交范围**

Run:

~~~powershell
git log --oneline --decorate -4
git diff master...HEAD --stat
~~~

Expected: branch contains the approved design commit plus focused content and README commits; no unrelated source or content files changed.

- [ ] **Step 3: 报告交付位置**

Report the local branch `codex/improve-project-overview`, link the README and screenshot, state the validation results, and explicitly note that the branch was not pushed.
