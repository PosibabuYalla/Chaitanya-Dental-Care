export type Branch = "tadigadapa" | "gurunakcolony";

export function getBranchFromToken(token: string | null): Branch | null {
  if (!token) return null;
  const t = token.trim();
  if (t && t === process.env.BRANCH1_SECRET?.trim()) return "tadigadapa";
  if (t && t === process.env.BRANCH2_SECRET?.trim()) return "gurunakcolony";
  return null;
}

export const BRANCH_LABELS: Record<Branch, { label: string; name: string; short: string }> = {
  tadigadapa: {
    label: "Branch 01",
    name: "Tadigadapa – Poranki",
    short: "Tadigadapa",
  },
  gurunakcolony: {
    label: "Branch 02",
    name: "Guru Nanak Colony",
    short: "Guru Nanak",
  },
};
