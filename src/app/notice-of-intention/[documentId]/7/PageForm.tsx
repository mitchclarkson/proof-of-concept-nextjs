"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention7Response } from "@/types";
import { FormEventHandler, useState } from "react";

const options = [
  { value: "noi.accompanied_by.1", label: "a copy of the resolution of the company to appoint an administrator" },
  { value: "noi.accompanied_by.2", label: "a record of the decision of the directors to appoint an administrator" },
];

export default function PageForm({
  accessToken,
  documentId,
  data,
}: {
  accessToken: string | undefined;
  documentId: string;
  data: GetNoticeOfIntention7Response["data"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [selectedOption, setSelectedOption] = useState(data.accompaniedBy || "");

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/7`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentId}/8`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Fieldset>
        <Legend>What is this accompanied by?</Legend>
        <RadioGroup onChange={setSelectedOption} name="AccompaniedBy" value={selectedOption}>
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
