"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { NoticeOfIntentionDocumentData } from "@/types";
import { FormEventHandler, useState } from "react";

export default function NoticeOfIntentionStage6Form({
  accessToken,
  documentData,
}: {
  accessToken: string | undefined;
  documentData: NoticeOfIntentionDocumentData;
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);
  const [selectedOption, setSelectedOption] = useState(documentData.appointer || "");

  const options = [
    {
      id: "accompanied-by_company-resolution",
      value: "a copy of the resolution of the company to appoint an administrator",
      label: "a copy of the resolution of the company to appoint an administrator",
    },
    {
      id: "accompanied-by_director-decision",
      value: "a record of the decision of the directors to appoint an administrator",
      label: "a record of the decision of the directors to appoint an administrator",
    },
  ];

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentData.documentId}/6`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentData.documentId}/7`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Fieldset>
        <Legend>What is this Notice of Intention accompanied by?</Legend>
        <RadioGroup onChange={setSelectedOption} name="AccompaniedBy" value={selectedOption}>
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
