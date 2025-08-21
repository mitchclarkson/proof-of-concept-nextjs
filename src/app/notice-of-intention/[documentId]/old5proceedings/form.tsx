"use client";

import { Button } from "@/components/button";
import { Field, Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { Textarea } from "@/components/textarea";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { NoticeOfIntentionDocumentData } from "@/types";
import { FormEventHandler, useState } from "react";

export default function NoticeOfIntentionStage5Form({
  accessToken,
  documentData,
}: {
  accessToken: string | undefined;
  documentData: NoticeOfIntentionDocumentData;
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);
  const [selectedOption, setSelectedOption] = useState(documentData.appointer || "");

  const options = [
    { id: "proceedings-comi", value: "COMI proceedings", label: "COMI proceedings" },
    {
      id: "proceedings-establishment",
      value: "establishment proceedings",
      label: "establishment proceedings",
    },
    {
      id: "proceedings-eu_regulation_primary",
      value: "proceedings to which the EU Regulation as it has effect in the law of the United Kingdom does not apply",
      label: "proceedings to which the EU Regulation as it has effect in the law of the United Kingdom does not apply",
    },
    {
      id: "proceedings-eu_regulation_secondary",
      value:
        "secondary proceedings under Regulation (EU) 2015/848 of the European Parliament and of the Council on insolvency proceedings",
      label:
        "secondary proceedings under Regulation (EU) 2015/848 of the European Parliament and of the Council on insolvency proceedings",
    },
  ];

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentData.documentId}/5`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentData.documentId}/6`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Fieldset>
        <Legend>What are the proceedings?</Legend>
        <RadioGroup onChange={setSelectedOption} name="Proceedings" value={selectedOption}>
          {options.map(({ id, value, label }) => (
            <RadioField key={id}>
              <Radio value={value} />
              <Label>{label}</Label>
            </RadioField>
          ))}
        </RadioGroup>
      </Fieldset>
      <Field>
        <Label>Why?</Label>
        <Textarea name="ProceedingsReason" />
      </Field>
      <Button type="submit" disabled={selectedOption === ""}>
        Continue
      </Button>
    </form>
  );
}
