import type { Metadata } from "next";
import BookmarksScreen from "@/components/BookmarksScreen";

export const metadata: Metadata = { title: "북마크" };

export default function BookmarksPage() {
  return <BookmarksScreen />;
}
