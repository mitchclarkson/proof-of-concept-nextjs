"use client";

import { Button } from "@/components/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/table";
import { Text } from "@/components/text";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention8Response, NoticeOfIntentionCacheDataDirector } from "@/types";
import { FormEventHandler, useState } from "react";

export default function PageForm({
  accessToken,
  documentId,
  cache,
  data,
}: {
  accessToken: string | undefined;
  documentId: string;
  cache: GetNoticeOfIntention8Response["cache"];
  data: GetNoticeOfIntention8Response["data"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [selectedDirector, setSelectedDirector] = useState<NoticeOfIntentionCacheDataDirector>({
    name: data.directorName || "",
    address: data.directorAddress || "",
  });

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (!selectedDirector) {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/8`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      // TODO: QFCs (redirect).

      window.location.href = `/notice-of-intention/${documentId}/10`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <>
      <div className="mt-10">
        <Table className="block">
          <TableHead className="block">
            <TableRow className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_104px]">
              <TableHeader className="block">Name</TableHeader>
              <TableHeader className="block">Address</TableHeader>
              <TableHeader className="block"></TableHeader>
            </TableRow>
          </TableHead>
          <TableBody className="block">
            {cache.directors.map((director, i) => (
              <TableRow key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_104px]">
                <TableCell className="flex items-center">{director.name}</TableCell>
                <TableCell className="flex items-center">{director.address}</TableCell>
                <TableCell className="flex items-center">
                  {/* TODO: Conditional check for selected director here. */}
                  {/* Switch between Select/Unselect buttons. */}
                  <Button onClick={() => setSelectedDirector(director)} outline>
                    Select
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="mt-10">
        <Text>Select a director to continue.</Text>
      </div>
      <form onSubmit={onSubmit} className="mt-4">
        <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
        <input type="hidden" name="DirectorName" value={selectedDirector.name} />
        <input type="hidden" name="DirectorAddress" value={selectedDirector.address} />
        <Button type="submit" disabled={!selectedDirector}>
          Continue
        </Button>
      </form>
    </>
  );
}
