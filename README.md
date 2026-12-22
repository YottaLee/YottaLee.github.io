# Minimalist Bilingual CV (`BartoszJarocki/cv` Static Edition)

基于 [`BartoszJarocki/cv`](https://github.com/BartoszJarocki/cv) 最新官方源码改造的个人求职主页，**100% 保留原版极简像素/等宽混排视觉与 A4 打印简历规范**，并针对 **GitHub Pages 纯静态托管** 与 **中/英双语求职场景** 做了无缝适配。

## 核心特性

- **1:1 原版视觉与排版**：保留 `GeistPixel-Square` + `GeistMono` 字体体系、自适应明暗配色（跟随系统）、`max-w-2xl` 极窄单栏高信息密度排版。
- **无缝中/英双语切换**：
  - 英文主页：`/`（极客像素标题 + 原版英文排版）
  - 中文主页：`/zh`（优化中英混排字体栈，中文清晰锐利、英文/数字保持 Geist 等宽）
  - 支持页面顶栏 `中文` / `EN` 按钮零闪烁切换，或按 `⌘+J` / `⌘+K`（Windows 为 `Ctrl+J` / `Ctrl+K`）呼出命令面板一键切换语言、复制邮箱、导出 PDF。
- **一键导出 A4 纸质简历**：在英文页（`/`）或中文页（`/zh`）按 `⌘+P` / `Ctrl+P`，`@media print` 自动隐藏网页交互按钮并展开项目与社交完整链接，直接生成单页高密度 A4 PDF 简历。
- **极客纯文本与大模型友好端点**（静态预生成）：
  - `/index.md`（英文 Markdown 简历）与 `/zh.md`（中文 Markdown 简历）
  - `/cv.txt`（80 列终端 ANSI 纯文本简历，支持 `curl <你的域名>/cv.txt`）
  - `/llms.txt`（供 AI Agent / 搜索爬虫读取的结构化简历摘要）
- **零配置 GitHub Pages 自动部署**：内置 `.github/workflows/deploy.yml` 与 `public/.nojekyll`，自动识别根域名仓库（`<username>.github.io`）或子路径仓库（如 `/cv`），无需手动修改 `basePath`。

## 快速定制个人信息

只需修改 **2 个位置**：

1. **简历内容与社交链接**：编辑 [`src/data/resume-data.ts`](./src/data/resume-data.ts)
   - `SHARED_CONTACT`：集中配置邮箱、电话、个人网站及 GitHub / Google Scholar / Hugging Face / LinkedIn / X 链接（改一处，中英双语同步生效）。
   - `RESUME_DATA_EN`：英文简历数据。
   - `RESUME_DATA_ZH`：中文简历数据。
2. **个人头像**：替换 `src/data/avatar.jpg`（建议使用正方形 JPG/PNG，构建时还会自动合成 OpenGraph 社交分享卡片）。

## 本地开发与校验

```bash
# 启动本地开发服务器 (http://localhost:3000 及 http://localhost:3000/zh)
npm run dev

# 代码格式化与规范检查
npm run check:fix

# 生成纯静态站点至 ./out 目录
npm run build

# 运行 32 项官方排版、打印链接、SEO 与可访问性校验
npm run verify
```

## 免费部署到 GitHub Pages（3 步上线）

1. 在 GitHub 新建公开仓库（推荐命名为 `<你的用户名>.github.io`，也可命名为 `cv` 等任意名称）。
2. 进入仓库 **Settings → Pages**，在 **Build and deployment → Source** 下拉框中选择 **`GitHub Actions`**。
3. 将本地代码推送到 GitHub `main` 分支，GitHub Actions 将在约 1 分钟内自动完成静态构建并发布上线：

```bash
git push -u origin master
```

## License

[MIT](./LICENSE)
