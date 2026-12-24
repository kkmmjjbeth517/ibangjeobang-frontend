"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Icon from "./Icon";
import LoginDialog from "./LoginDialog";
import { fetchUser, type User } from "@/lib/auth";
import { createBrowserStore } from "@/lib/browserStore";
import { initialConsultations, isConsultation, respond, type Consultation } from "@/lib/consultations";
import { findHome, homeHref } from "@/lib/homes";

const bookmarkStore = createBrowserStore<string>(
  "ibjb.favorites", () => localStorage, ["mapo", "helio", "eunma"],
  (value): value is string => typeof value === "string" && !!findHome(value), true,
);
const consultationStore = createBrowserStore<Consultation>(
  "ibjb.consultations", () => sessionStorage, initialConsultations, isConsultation, false,
);
const storageBlocked = "브라우저 저장이 차단되어 새로고침하면 변경 내용이 사라질 수 있습니다.";

/** 홈 화면에 "이 단지를 보여 줘"라고 요청한 기록. 같은 단지를 다시 눌러도 반응하도록 번호를 붙입니다. */
type HomeRequest = { seq: number; id: string | null; keepChat: boolean };

type AppState = {
  notice: (message: string) => void;
  openPopup: (title: string, body: ReactNode) => void;
  closePopup: () => void;
  /** 로그인한 사용자. 로그인 전이면 null, 처음 열 때 백엔드에 확인하는 동안은 undefined */
  user: User | null | undefined;
  setUser: (user: User | null) => void;
  openLogin: () => void;
  savedIds: string[];
  toggleSave: (id: string) => void;
  consultations: Consultation[];
  /** 챗봇에 열린 상담 번호. -1이면 새 대화 */
  active: number;
  setActive: (index: number) => void;
  /** 대화기록 화면에서 고른 상담 번호 */
  selected: number;
  setSelected: (index: number) => void;
  ask: (question: string) => void;
  unread: boolean;
  setUnread: (value: boolean) => void;
  homeRequest: HomeRequest;
  openHome: (id: string | null, options?: { keepChat?: boolean }) => void;
};

const AppContext = createContext<AppState | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp은 AppProvider 안에서만 쓸 수 있습니다.");
  return value;
}

export default function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [message, setMessage] = useState<string | null>(null);
  const [popup, setPopup] = useState<{ title: string; body: ReactNode } | null>(null);
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeChoice, setActive] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const [unread, setUnread] = useState(false);
  const [homeRequest, setHomeRequest] = useState<HomeRequest>({ seq: 0, id: null, keepChat: true });
  const timer = useRef<number | undefined>(undefined);
  const dialog = useRef<HTMLDialogElement>(null);

  const savedIds = bookmarkStore.useItems();
  const consultations = consultationStore.useItems();
  const active = activeChoice ?? consultations.length - 1;

  const notice = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(null), 3000);
  }, []);

  // 처음 열거나 새로고침하면, 로그인되어 있는지 백엔드에 한 번 물어봅니다.
  useEffect(() => {
    const settle = (found: User | null) => setUser((now) => (now === undefined ? found : now)); // 그사이 로그인했다면 그대로 둡니다.
    fetchUser().then(settle, () => settle(null));
  }, []);

  useEffect(() => {
    if (popup) dialog.current?.showModal();
  }, [popup]);

  function toggleSave(id: string) {
    const adding = !savedIds.includes(id);
    const stored = bookmarkStore.save(adding ? [...savedIds, id] : savedIds.filter((item) => item !== id));
    if (!stored) notice(storageBlocked);
    else notice(adding ? "관심 단지에 추가했습니다." : "관심 단지에서 삭제했습니다.");
  }

  function ask(question: string) {
    const date = new Date().toLocaleString("ko-KR", { dateStyle: "long", timeStyle: "short" });
    const turn = respond(question);
    const isNew = !consultations[active];
    const index = isNew ? consultations.length : active;
    const stored = consultationStore.save(
      isNew
        ? [...consultations, { title: question.slice(0, 56), date, turns: [turn] }]
        : consultations.map((item, i) => (i === index ? { ...item, date, turns: [...item.turns, turn] } : item)),
    );
    setActive(index);
    setSelected(index);
    if (!stored) notice(storageBlocked);
  }

  function openHome(id: string | null, { keepChat = false } = {}) {
    dialog.current?.close();
    setHomeRequest((previous) => ({ seq: previous.seq + 1, id, keepChat }));
    const href = id ? homeHref(id) : "/";
    if (pathname !== "/") router.push(href);
    // 이미 홈이면 주소만 바꿔 지도를 다시 만들지 않고 바로 이동합니다.
    else if (href !== `${location.pathname}${location.search}`) window.history.pushState(null, "", href);
  }

  return (
    <AppContext
      value={{
        notice, savedIds, toggleSave, consultations, active, setActive, selected, setSelected,
        ask, unread, setUnread, homeRequest, openHome,
        openPopup: (title, body) => setPopup({ title, body }),
        closePopup: () => dialog.current?.close(),
        user, setUser,
        openLogin: () => setLoginOpen(true),
      }}
    >
      {children}
      <dialog id="popup" ref={dialog} aria-labelledby="popup-title" onClose={() => setPopup(null)}>
        <div className="popup-head">
          <h2 id="popup-title">{popup?.title}</h2>
          <button type="button" id="dismiss" aria-label="닫기" onClick={() => dialog.current?.close()}>
            <Icon name="x" size={30} />
          </button>
        </div>
        <div id="popup-body">{popup?.body}</div>
      </dialog>
      {loginOpen && <LoginDialog onClose={() => setLoginOpen(false)} />}
      <div id="status" role="status" hidden={!message}>{message}</div>
    </AppContext>
  );
}
