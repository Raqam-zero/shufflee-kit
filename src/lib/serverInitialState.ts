import { cookies } from "next/headers";
import {
  InitialEditorSnapshot,
  SSR_STATE_COOKIE,
  parseSnapshotCookie,
} from "./ssrState";

export async function getInitialEditorSnapshot(): Promise<InitialEditorSnapshot | null> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(SSR_STATE_COOKIE)?.value;
    return parseSnapshotCookie(raw);
  } catch {
    return null;
  }
}
