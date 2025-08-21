"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention1Response } from "@/types";
import { FormEventHandler, useState } from "react";

export default function NoticeOfIntentionStage1Form({
  accessToken,
  cache,
  data,
}: {
  accessToken: string | undefined;
  cache: GetNoticeOfIntention1Response["cache"];
  data: GetNoticeOfIntention1Response["data"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);
  const [selectedOption, setSelectedOption] = useState(data.court || "");

  const options = [
    { id: "court-birmingham", value: "Birmingham", label: "Birmingham" },
    { id: "court-bristol", value: "Bristol", label: "Bristol" },
    { id: "court-leeds", value: "Leeds", label: "Leeds" },
    { id: "court-liverpool", value: "Liverpool", label: "Liverpool" },
    { id: "court-london", value: "London", label: "London" },
    { id: "court-manchester", value: "Manchester", label: "Manchester" },
    { id: "court-newcastle", value: "Newcastle", label: "Newcastle" },
    { id: "court-wales", value: "Wales", label: "Wales" },
  ];

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${data.documentId}/1`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${data.documentId}/2`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Fieldset>
        <Legend>Where is the court?</Legend>
        <RadioGroup onChange={setSelectedOption} name="Court" value={selectedOption}>
          {options.map(({ id, value, label }) => (
            <RadioField key={id}>
              <Radio value={value} />
              <Label>{label}</Label>
            </RadioField>
          ))}
        </RadioGroup>
      </Fieldset>
      <Button type="submit" disabled={selectedOption === ""}>
        Continue
      </Button>
    </form>
  );
}
