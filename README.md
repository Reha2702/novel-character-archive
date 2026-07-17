# 人物志｜小说角色档案库

基于大语言模型抽取结果构建的小说人物信息检索网站，可按小说名或主人公姓名查询结构化人物画像。

## 在线演示

[https://renwuzhi-character-archive.demo-frosty-4n0z9hrb.chatgpt.site](https://renwuzhi-character-archive.demo-frosty-4n0z9hrb.chatgpt.site)

## 核心功能

- 按小说名或主人公姓名实时搜索
- 按主角判定置信度筛选
- 分组展示基础人设、性格特征、心理动机、语言风格和行为习惯
- 展示模型质量说明与待复核信息
- 适配桌面端和移动端

## 项目数据

网站载入 133 部小说的结构化主人公档案，包含 5 大类、23 项人物指标。原始小说经过 EPUB 解析、长文本抽样、模型抽取、跨片段合并和字段校验后，输出为 CSV 与 JSONL，再转换为前端检索数据。

## 技术栈

- Next.js / React / TypeScript
- Vinext / Vite / Cloudflare Workers
- CSS 响应式布局
- 阿里云百炼大模型抽取数据

## 本地运行

```bash
pnpm install
pnpm run dev
```

生产构建：

```bash
pnpm run build
```

## 数据说明

当前人物画像基于全书不同位置的文本窗口抽样生成，并非逐章全文精读。模型无法确认的信息标记为“文本未明确”，推断信息标记为“合理推断”。项目数据仅用于学习、研究与作品集展示。
