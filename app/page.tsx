"use client";

import { useMemo, useState } from "react";
import personas from "./personas.json";

type Persona = Record<string, string>;

const sections = [
  {
    id: "basic",
    title: "基础人设",
    index: "01",
    fields: ["身份", "职业", "学历", "外形", "背景设定"],
  },
  {
    id: "personality",
    title: "性格特征",
    index: "02",
    fields: ["核心性格", "反差性格", "情绪倾向", "处事方式"],
  },
  {
    id: "motivation",
    title: "心理动机",
    index: "03",
    fields: ["原生家庭", "成长经历", "创伤", "价值观", "梦想", "信念"],
  },
  {
    id: "language",
    title: "语言风格",
    index: "04",
    fields: ["说话风格", "语言风格", "口头禅", "称呼习惯"],
  },
  {
    id: "behavior",
    title: "行为习惯",
    index: "05",
    fields: ["习惯作息", "标志性动作", "日常偏好", "行为边界"],
  },
] as const;

function initials(name: string) {
  return name.trim().slice(0, 2) || "未";
}

function Confidence({ value }: { value: string }) {
  const level = value.includes("高") ? "high" : value.includes("中") ? "medium" : "low";
  return <span className={`confidence confidence-${level}`}>{value || "未评级"}</span>;
}

export default function Home() {
  const rows = personas as Persona[];
  const [query, setQuery] = useState("");
  const [confidence, setConfidence] = useState("全部");
  const [selectedFile, setSelectedFile] = useState(rows[0]?.来源文件 ?? "");

  const filtered = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase("zh-CN");
    return rows.filter((row) => {
      const matchesQuery =
        !keyword ||
        row.书名?.toLocaleLowerCase("zh-CN").includes(keyword) ||
        row.主角姓名?.toLocaleLowerCase("zh-CN").includes(keyword);
      const matchesConfidence =
        confidence === "全部" || row.主角判定置信度?.includes(confidence);
      return matchesQuery && matchesConfidence;
    });
  }, [rows, query, confidence]);

  const selected =
    filtered.find((row) => row.来源文件 === selectedFile) ?? filtered[0] ?? rows[0];

  function choose(row: Persona) {
    setSelectedFile(row.来源文件);
    if (window.innerWidth < 820) {
      requestAnimationFrame(() => document.querySelector(".profile")?.scrollIntoView({ behavior: "smooth" }));
    }
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="人物志首页">
          <span className="brand-mark">人</span>
          <span>人物志</span>
          <small>小说角色档案库</small>
        </a>
        <div className="dataset-status">
          <span className="status-dot" />
          数据集已载入 <strong>{rows.length}</strong> 个角色
        </div>
      </header>

      <section className="intro" id="top">
        <div>
          <p className="eyebrow">CHARACTER RESEARCH ARCHIVE</p>
          <h1>在故事里，找到一个人</h1>
          <p className="intro-copy">检索小说与主人公，查看从文本中提取的完整人物画像。</p>
        </div>
        <div className="search-wrap">
          <span className="search-symbol" aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索小说名或主人公姓名"
            aria-label="搜索小说名或主人公姓名"
            autoComplete="off"
          />
          {query && (
            <button className="clear-button" onClick={() => setQuery("")} aria-label="清空搜索">×</button>
          )}
          <kbd>搜索</kbd>
        </div>
      </section>

      <div className="workspace">
        <aside className="results" aria-label="搜索结果">
          <div className="results-toolbar">
            <div>
              <strong>{filtered.length}</strong>
              <span>条匹配结果</span>
            </div>
            <div className="filter-tabs" aria-label="置信度筛选">
              {["全部", "高", "中"].map((item) => (
                <button
                  key={item}
                  className={confidence === item ? "active" : ""}
                  onClick={() => setConfidence(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="result-list">
            {filtered.map((row) => (
              <button
                className={`result-item ${selected?.来源文件 === row.来源文件 ? "selected" : ""}`}
                key={row.来源文件}
                onClick={() => choose(row)}
              >
                <span className="avatar">{initials(row.主角姓名)}</span>
                <span className="result-copy">
                  <strong>{row.主角姓名}</strong>
                  <span>{row.书名}</span>
                </span>
                <Confidence value={row.主角判定置信度} />
              </button>
            ))}
            {!filtered.length && (
              <div className="empty-state">
                <strong>没有找到相关角色</strong>
                <span>试试更短的书名或主人公姓名</span>
                <button onClick={() => { setQuery(""); setConfidence("全部"); }}>查看全部角色</button>
              </div>
            )}
          </div>
        </aside>

        {selected && (
          <article className="profile">
            <div className="profile-hero">
              <div className="profile-heading">
                <span className="profile-avatar">{initials(selected.主角姓名)}</span>
                <div>
                  <div className="profile-meta">
                    <span>{selected.书名}</span>
                    <Confidence value={selected.主角判定置信度} />
                  </div>
                  <h2>{selected.主角姓名}</h2>
                  <p>{selected["基础人设-身份"]}</p>
                </div>
              </div>
              <nav className="section-nav" aria-label="人物档案章节">
                {sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
              </nav>
            </div>

            <div className="profile-content">
              {sections.map((section) => (
                <section className="profile-section" id={section.id} key={section.id}>
                  <div className="section-title">
                    <span>{section.index}</span>
                    <h3>{section.title}</h3>
                  </div>
                  <dl>
                    {section.fields.map((field) => {
                      const value = selected[`${section.title}-${field}`] || "文本未明确";
                      return (
                        <div className={value.length > 90 ? "wide" : ""} key={field}>
                          <dt>{field}</dt>
                          <dd className={value === "文本未明确" ? "unknown" : ""}>{value}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </section>
              ))}

              <section className="quality-note">
                <div>
                  <span>数据说明</span>
                  <strong>模型提取与人工复核参考</strong>
                </div>
                <p>{selected.质量说明}</p>
              </section>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
