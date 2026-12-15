import type { ReactNode } from "react";

export function StakeholderFeedback({ children }: { children: ReactNode }) {
  return <aside aria-label="Client review">{children}</aside>;
}
