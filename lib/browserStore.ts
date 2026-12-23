import { useSyncExternalStore } from "react";

/** 브라우저 저장소(localStorage/sessionStorage)에 배열을 보관하고, 바뀌면 화면을 다시 그리게 합니다. */
export function createBrowserStore<T>(
  key: string,
  getStorage: () => Storage,
  initial: T[],
  isValid: (value: unknown) => value is T,
  allowEmpty: boolean,
) {
  let items: T[] | null = null;
  const listeners = new Set<() => void>();

  function read() {
    if (items) return items;
    items = initial;
    try {
      const raw = getStorage().getItem(key);
      if (raw !== null) {
        const data: unknown = JSON.parse(raw);
        if (!Array.isArray(data) || !data.every(isValid)) throw new Error("저장 형식이 올바르지 않습니다.");
        if (data.length || allowEmpty) items = data;
      }
    } catch (error) {
      console.error("저장된 정보를 읽지 못해 기본 예시를 표시합니다.", error);
    }
    return items;
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  };

  return {
    useItems: () => useSyncExternalStore(subscribe, read, () => initial),
    /** 저장에 실패하면(차단·용량 초과) false. 화면에는 그대로 반영됩니다. */
    save(next: T[]) {
      items = next;
      listeners.forEach((listener) => listener());
      try {
        getStorage().setItem(key, JSON.stringify(next));
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
  };
}
