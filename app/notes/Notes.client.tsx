"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { useDebouncedCallback } from "use-debounce";

import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import NoteList from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import SearchBox from "@/components/SearchBox/SearchBox";
import { createNote, deleteNote } from "@/lib/api";
import { notesQueryOptions } from "@/lib/noteQueries";
import type { CreateNoteParams } from "@/types/note";

import css from "./NotesPage.module.css";

export default function NotesClient() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const notesQuery = useQuery({
    ...notesQueryOptions(page, search),
    placeholderData: keepPreviousData,
  });

  function refreshNotes() {
    return queryClient.invalidateQueries({ queryKey: ["notes"] });
  }

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: refreshNotes,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: async (_, id) => {
      queryClient.removeQueries({ queryKey: ["note", id], exact: true });

      if (page > 1 && notesQuery.data?.notes.length === 1) {
        setPage(page - 1);
      }

      await refreshNotes();
    },
  });

  const updateSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 400);

  function handleSearchChange(value: string) {
    setSearchInput(value);
    updateSearch(value);
  }

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  async function handleCreate(values: CreateNoteParams) {
    await createMutation.mutateAsync(values);
    closeModal();
  }

  const notes = notesQuery.data?.notes ?? [];
  const totalPages = notesQuery.data?.totalPages ?? 0;

  return (
    <main className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchInput} onChange={handleSearchChange} />

        {totalPages > 1 && page <= totalPages && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}

        <button
          className={css.button}
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Create note +
        </button>
      </header>

      {notesQuery.isPending && <p role="status">Loading notes…</p>}

      {notesQuery.isError && (
        <p role="alert">
          Could not fetch the list of notes. {notesQuery.error.message}
        </p>
      )}

      {deleteMutation.isError && (
        <p role="alert">Unable to delete the note.</p>
      )}

      {notesQuery.isSuccess && notes.length === 0 && <p>No notes found.</p>}

      {notes.length > 0 && (
        <NoteList
          notes={notes}
          onDelete={(id) => deleteMutation.mutate(id)}
          isDeleting={deleteMutation.isPending || notesQuery.isPlaceholderData}
        />
      )}

      {isModalOpen && (
        <Modal onClose={closeModal} label="Create note">
          <NoteForm onSubmit={handleCreate} onCancel={closeModal} />
        </Modal>
      )}
    </main>
  );
}