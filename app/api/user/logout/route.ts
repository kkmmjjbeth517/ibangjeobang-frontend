import { cookies } from "next/headers";

/**
 * 로그아웃. 로그인 쿠키는 화면 코드에서 지울 수 없어(httpOnly) 서버인 이곳에서 지웁니다.
 * 백엔드에 POST /user/logout 이 생기면 이 파일만 지우면 됩니다. 그러면 요청이 백엔드로 전달됩니다.
 */
export async function POST() {
  (await cookies()).delete("access_token");
  return new Response(null, { status: 204 });
}
