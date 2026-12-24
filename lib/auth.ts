// 로그인·회원가입. /api/... 요청은 next.config.ts가 백엔드로 전달합니다.
// 로그인 정보(토큰)는 백엔드가 쿠키로 저장하므로 화면 코드에서는 다루지 않습니다.
export type User = { id: string; name: string };

const isUser = (value: unknown): value is User =>
  typeof value === "object" && value !== null &&
  typeof (value as User).id === "string" && typeof (value as User).name === "string";

const NO_SERVER = "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.";

/** 백엔드에 요청합니다. 연결이 안 되거나 서버 오류(500번대)면 화면에 보여 줄 문구로 Error를 던집니다. */
async function request(path: string, body?: object): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(`/api/user${path}`, {
      method: body ? "POST" : "GET",
      headers: body && { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new Error(NO_SERVER);
  }
  if (response.status >= 500) throw new Error(NO_SERVER);
  return response;
}

/** 응답에서 아이디와 이름만 꺼냅니다. */
async function readUser(response: Response): Promise<User> {
  const data: unknown = await response.json().catch(() => null);
  if (!isUser(data)) throw new Error("서버 응답을 읽지 못했습니다. 잠시 후 다시 시도해 주세요.");
  return { id: data.id, name: data.name };
}

/** 지금 로그인한 사용자. 로그인하지 않았거나 로그인이 만료됐으면 null */
export async function fetchUser(): Promise<User | null> {
  const response = await request("");
  return response.ok ? readUser(response) : null;
}

export async function login(input: { id: string; password: string }): Promise<User> {
  const response = await request("/login", input);
  if (response.status === 401) throw new Error("아이디 또는 비밀번호가 올바르지 않습니다.");
  if (!response.ok) throw new Error("로그인하지 못했습니다. 입력한 내용을 확인해 주세요.");
  return readUser(response);
}

export async function signup(input: { id: string; password: string; name: string }): Promise<void> {
  const response = await request("/signup", input);
  if (response.status === 409) throw new Error("이미 사용 중인 아이디입니다. 다른 아이디를 입력해 주세요.");
  if (!response.ok) throw new Error("가입하지 못했습니다. 입력한 내용을 확인해 주세요.");
}

export async function logout(): Promise<void> {
  const response = await request("/logout", {});
  if (!response.ok) throw new Error("로그아웃하지 못했습니다. 다시 시도해 주세요.");
}
