import type { Metadata } from "next";
import HistoryScreen from "@/components/HistoryScreen";

export const metadata: Metadata = { title: "대화기록" };

export default function HistoryPage() {
  return <HistoryScreen />;
}
