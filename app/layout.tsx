import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "人物志｜小说角色档案库",
  description: "搜索小说名或主人公姓名，查看结构化人物画像。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
