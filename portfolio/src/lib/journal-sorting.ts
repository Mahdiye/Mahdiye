// Fictional publications. Issue dates are ISO dates, independent of local time zones.
export const journals = [
  { id: 42, title: "Tidal Studies", date: "2026-06-24", volume: 18, issue: 6, subject: "Coasts" },
  { id: 103, title: "Atlas of Cities", date: "2026-06-18", volume: 7, issue: 2, subject: "Cities" },
  { id: 9, title: "Woodland Review", date: "2026-06-12", volume: 32, issue: 3, subject: "Forests" },
  { id: 17, title: "Fieldwork Quarterly", date: "2026-06-05", volume: 10, issue: 2, subject: "Methods" },
] as const;

export type Journal = (typeof journals)[number];
export const options = [
  { field: "date", label: "Latest issue (Newest first)", descending: true },
  { field: "date", label: "Latest issue (Oldest first)", descending: false },
  { field: "title", label: "Title (A–Z)", descending: false },
  { field: "title", label: "Title (Z–A)", descending: true },
  { field: "id", label: "ID (Low → High)", descending: false },
  { field: "id", label: "ID (High → Low)", descending: true },
] as const;
export type SortOption = (typeof options)[number];

export function orderJournals(sort: SortOption) {
  return [...journals].sort((a, b) => {
    const diff = sort.field === "id" ? a.id - b.id : a[sort.field].localeCompare(b[sort.field], "en");
    return sort.descending ? -diff : diff;
  });
}
