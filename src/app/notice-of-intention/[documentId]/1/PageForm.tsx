"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention1Response } from "@/types";
import { FormEventHandler, useState } from "react";

const options = [
  { value: "noi.court.1", label: "Birmingham" },
  { value: "noi.court.2", label: "Bristol" },
  { value: "noi.court.3", label: "Leeds" },
  { value: "noi.court.4", label: "Liverpool" },
  { value: "noi.court.5", label: "London" },
  { value: "noi.court.6", label: "Manchester" },
  { value: "noi.court.7", label: "Newcastle" },
  { value: "noi.court.8", label: "Wales" },
];

export default function PageForm({
  accessToken,
  documentId,
  court,
}: {
  accessToken: string | undefined;
  documentId: string;
  court: GetNoticeOfIntention1Response["data"]["court"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [selectedOption, setSelectedOption] = useState(court || "");

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/1`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentId}/2`;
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
          {options.map((option, i) => (
            <RadioField key={i}>
              <Radio value={option.value} />
              <Label>{option.label}</Label>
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
