import { connection } from "next/server";
import HomeScreen from "@/components/HomeScreen";

export default async function HomePage() {
  // 주소의 ?home=단지id 를 서버에서도 읽어, 공유받은 링크가 처음부터 그 단지로 열리게 합니다.
  await connection();
  return <HomeScreen />;
}
