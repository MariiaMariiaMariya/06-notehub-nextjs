import { Suspense } from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { connection } from "next/server";

import { notesQueryOptions } from "@/lib/noteQueries";

import Loading from "../loading";
import NotesClient from "./Notes.client";

export default function NotesPage() {
  return (
    <Suspense fallback={<Loading />}>
      <NotesContent />
    </Suspense>
  );
}

async function NotesContent() {
  await connection();

  const queryClient = new QueryClient();
  await queryClient.fetchQuery(notesQueryOptions(1, ""));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}