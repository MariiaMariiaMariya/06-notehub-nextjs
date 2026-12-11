import axios from "axios";

import type {
  CreateNoteParams,
  FetchNotesParams,
  FetchNotesResponse,
  Note,
} from "@/types/note";

const noteApi = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

export async function fetchNotes({ page, search }: FetchNotesParams) {
  const { data } = await noteApi.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage: 12,
      search: search || undefined,
    },
  });

  return data;
}

export async function fetchNoteById(id: Note["id"]) {
  const { data } = await noteApi.get<Note>(`/notes/${encodeURIComponent(id)}`);

  return data;
}

export async function createNote(note: CreateNoteParams) {
  const { data } = await noteApi.post<Note>("/notes", note);
  return data;
}

export async function deleteNote(id: Note["id"]) {
  const { data } = await noteApi.delete<Note>(
    `/notes/${encodeURIComponent(id)}`,
  );

  return data;
}
