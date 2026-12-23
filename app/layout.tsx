import type { Metadata } from "next";
import type { ReactNode } from "react";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import AppProvider from "@/components/AppProvider";
import { Sidebar, Topbar } from "@/components/Shell";

export const metadata: Metadata = {
  title: { default: "이방저방 · 홈", template: "이방저방 · %s" },
  description: "지도와 AI 챗봇으로 찾는 아파트, 이방저방",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <AppProvider>
          <Topbar />
          <Sidebar />
          <main>{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
