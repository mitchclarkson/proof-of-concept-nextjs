"use client";

import { Button } from "@/components/button";
import { Field, Label } from "@/components/fieldset";
import { LoadingIcon } from "@/components/icons";
import { Input } from "@/components/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/table";
import { Text } from "@/components/text";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type {
  GetNoticeOfIntention3Response,
  InsolvencyPractitioner,
  PostInsolvencyPractitionerDirectoryResponse,
} from "@/types";
import { FormEventHandler, useEffect, useState } from "react";

// TODO: Don't accept empty input. Formik?
// TODO: Add isSubmitting state.

// TODO: Split up the forms into different components now.

// TODO: Look at what formData looks like on the server.

// function formatName(name: string) {
//   let tokens = name.split(" ");

//   // Strip the title.
//   if (["MR", "MRS", "MISS", "MS"].includes(tokens[0].toUpperCase())) {
//     tokens = tokens.slice(1);
//   }

//   // Capitalise the first letter of each token.
//   tokens = tokens.map((t) => t.charAt(0).toUpperCase() + t.slice(1));

//   return tokens.join(" ");
// }

export default function PageForm({
  accessToken,
  documentId,
  administrators,
}: {
  accessToken: string | undefined;
  documentId: string;
  administrators: GetNoticeOfIntention3Response["data"]["administrators"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [practitioners, setPractitioners] = useState<InsolvencyPractitioner[]>([]);
  const [selectedPractitioners, setSelectedPractitioners] = useState<InsolvencyPractitioner[]>(administrators);

  const onSubmitInsolvencyPractitionerDirectory: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);

    try {
      const response = await fetch(`http://localhost:5027/insolvency-practitioner-directory`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      const { insolvencyPractitioners } = (await response.json()) as PostInsolvencyPractitionerDirectoryResponse;
      setPractitioners(insolvencyPractitioners);
    } catch (error) {
      // TODO: Stuff.
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedPractitioners.length === 0) {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/3`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentId}/4`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <>
      <form onSubmit={onSubmitInsolvencyPractitionerDirectory} className="flex flex-col items-start gap-6 mt-10">
        <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
        <div className="flex items-end gap-4">
          <Field>
            <Label>Forename</Label>
            <Input name="IPForename" />
          </Field>
          <Field>
            <Label>Surname</Label>
            <Input name="IPSurname" />
          </Field>
          <Field>
            <Label>Company</Label>
            <Input name="IPCompany" />
          </Field>
          <Field>
            <Label>Town/City</Label>
            <Input name="IPTown" />
          </Field>
          <Button type="submit" disabled={isSubmitting}>
            Search
            {isSubmitting && <LoadingIcon />}
          </Button>
        </div>
      </form>
      <div className="mt-10">
        <Table className="block">
          <TableHead className="block">
            <TableRow className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_104px]">
              <TableHeader className="block">Name</TableHeader>
              <TableHeader className="block">Company</TableHeader>
              <TableHeader className="block"></TableHeader>
            </TableRow>
          </TableHead>
          <TableBody className="block">
            {practitioners
              .filter((practitioner) => !selectedPractitioners.map((p) => p.number).includes(practitioner.number))
              .map((practitioner, i) => (
                <TableRow key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_104px]">
                  <TableCell className="flex items-center">{practitioner.name}</TableCell>
                  <TableCell className="flex items-center">{practitioner.company}</TableCell>
                  <TableCell className="flex items-center">
                    <Button
                      onClick={() => setSelectedPractitioners([...selectedPractitioners, practitioner])}
                      outline
                      disabled={selectedPractitioners.length >= 2}
                    >
                      Select
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            {selectedPractitioners.map((selectedPractitioner, i) => (
              <TableRow key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_104px]">
                <TableCell className="flex items-center font-semibold">{selectedPractitioner.name}</TableCell>
                <TableCell className="flex items-center font-semibold">{selectedPractitioner.company}</TableCell>
                <TableCell className="flex items-center">
                  <Button
                    onClick={() =>
                      setSelectedPractitioners([
                        ...selectedPractitioners.filter((p) => p.number !== selectedPractitioner.number),
                      ])
                    }
                    outline
                  >
                    Unselect
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {selectedPractitioners.length === 0 && practitioners.length === 0 && (
          <div className="py-10">
            <Text className="text-center">Search the Insolvency Practitioner Directory to select administrators.</Text>
          </div>
        )}
      </div>
      <div className="mt-10">
        <Text>Select up to two administrators to continue.</Text>
      </div>
      <form onSubmit={onSubmit} className="mt-4">
        <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
        {selectedPractitioners.map((selectedPractitioner, i) => (
          <div key={i}>
            <input type="hidden" name={`InsolvencyPractitioners[${i}].Number`} value={selectedPractitioner.number} />
            <input type="hidden" name={`InsolvencyPractitioners[${i}].Name`} value={selectedPractitioner.name} />
            <input type="hidden" name={`InsolvencyPractitioners[${i}].Company`} value={selectedPractitioner.company} />
            <input type="hidden" name={`InsolvencyPractitioners[${i}].Address`} value={selectedPractitioner.address} />
          </div>
        ))}
        <Button type="submit" disabled={selectedPractitioners.length === 0}>
          Continue
        </Button>
      </form>
    </>
  );
}
