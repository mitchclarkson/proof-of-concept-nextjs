"use client";

import type { User } from "@/types";
import { UserContext } from "./UserContext";

export function Providers({ user, children }: { user: User; children: React.ReactNode }) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}
