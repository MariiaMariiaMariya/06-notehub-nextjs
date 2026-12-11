import { queryOptions } from "@tanstack/react-query";

import { fetchNoteById, fetchNotes } from "@/lib/api";

export function notesQueryOptions(page: number, search: string) {
  return queryOptions({
    queryKey: ["notes", page, search],
    queryFn: () => fetchNotes({ page, search }),
  });
}

export function noteDetailsQueryOptions(id: string) {
  return queryOptions({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
}
