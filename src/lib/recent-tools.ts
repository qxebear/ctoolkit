import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ctoolkit.recent.v1";
const MAX_RECENT = 8;

function read(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function recordToolVisit(toolId: string): void {
  const current = read().filter((id) => id !== toolId);
  current.unshift(toolId);
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(current.slice(0, MAX_RECENT)),
  );
  window.dispatchEvent(new CustomEvent("ctoolkit:recent-updated"));
}

export function useRecentTools(): string[] {
  const [ids, setIds] = useState<string[]>(() => read());

  const refresh = useCallback(() => setIds(read()), []);

  useEffect(() => {
    window.addEventListener("ctoolkit:recent-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("ctoolkit:recent-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  return ids;
}
