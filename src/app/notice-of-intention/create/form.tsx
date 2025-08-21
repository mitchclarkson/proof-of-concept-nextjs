"use client";

import { Button } from "@/components/button";
import { Description, Field, Label } from "@/components/fieldset";
import { Input } from "@/components/input";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { PostNoticeOfIntentionCreateResponse } from "@/types";
import { FormEventHandler, useState } from "react";

export default function NoticeOfIntentionCreateForm({ accessToken }: { accessToken: string | undefined }) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);
  const [companyNumber, setCompanyNumber] = useState("");

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (companyNumber === "" || companyNumber.length !== 8) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5027/notice-of-intention/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });
      const { documentId } = (await response.json()) as PostNoticeOfIntentionCreateResponse;
      window.location.href = `/notice-of-intention/${documentId}/1`;
    } catch (error) {
      // TODO: Error handling.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Field>
        <Label>Company number</Label>
        <Description>Enter the company number of the company you want to file a notice of intention for.</Description>
        <Input onChange={(event) => setCompanyNumber(event.target.value)} name="CompanyNumber" value={companyNumber} />
      </Field>
      <Button type="submit" disabled={companyNumber === "" || companyNumber.length !== 8}>
        Start now
      </Button>
    </form>
  );
}
