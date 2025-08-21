"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { NoticeOfIntentionDocumentData } from "@/types";
import { FormEventHandler, useState } from "react";

export default function NoticeOfIntentionStage2Form({
  accessToken,
  documentData,
}: {
  accessToken: string | undefined;
  documentData: NoticeOfIntentionDocumentData;
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);
  const [selectedOption, setSelectedOption] = useState(documentData.appointer || "");

  const options = [
    { id: "appointer-the_company", value: "The company", label: "The company" },
    {
      id: "appointer-the_directors_of_the_company",
      value: "The directors of the company",
      label: "The directors of the company",
    },
  ];

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentData.documentId}/2`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentData.documentId}/3`;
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
