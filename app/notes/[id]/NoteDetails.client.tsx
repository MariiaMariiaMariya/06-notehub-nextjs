"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import { noteDetailsQueryOptions } from "../../../lib/noteQueries";
import css from "./NoteDetails.module.css";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();
  const {
    data: note,
    isLoading,
    error,
  } = useQuery(noteDetailsQueryOptions(id));

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (error || !note) {
    return <p>Something went wrong.</p>;
  }

  return (
    <main>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>
            <time dateTime={note.createdAt}>
              {dateFormatter.format(new Date(note.createdAt))}
            </time>
          </p>
        </div>
      </div>
    </main>
  );
}
