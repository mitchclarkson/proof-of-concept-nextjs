"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention2Response } from "@/types";
import { FormEventHandler, useState } from "react";

const options = [
  { value: "noi.appointer.1", label: "The company" },
  { value: "noi.appointer.2", label: "The directors of the company" },
];

export default function PageForm({
  accessToken,
  documentId,
  appointer,
}: {
  accessToken: string | undefined;
  documentId: string;
  appointer: GetNoticeOfIntention2Response["data"]["appointer"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [selectedOption, setSelectedOption] = useState(appointer || "");

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/2`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentId}/3`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Fieldset>
        <Legend>Who is the appointer?</Legend>
        <RadioGroup onChange={setSelectedOption} name="Appointer" value={selectedOption}>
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
