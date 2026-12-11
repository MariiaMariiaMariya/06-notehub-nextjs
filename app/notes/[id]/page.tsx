import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { connection } from "next/server";
import { Suspense } from "react";

import { noteDetailsQueryOptions } from "../../../lib/noteQueries";
import Loading from "../../loading";
import NoteDetailsClient from "../NoteDetails.client";

interface NoteDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function NoteDetailsPage({ params }: NoteDetailsPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <NoteDetailsContent params={params} />
    </Suspense>
  );
}

async function NoteDetailsContent({ params }: NoteDetailsPageProps) {
  await connection();

  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.query(noteDetailsQueryOptions(id));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}