"use client";

import { Button } from "@/components/button";
import { Field, Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { Textarea } from "@/components/textarea";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention6Response } from "@/types";
import { FormEventHandler, useState } from "react";

const options = [
  { value: "noi.proceedings.1", label: "COMI proceedings" },
  { value: "noi.proceedings.2", label: "establishment proceedings" },
  {
    value: "noi.proceedings.3",
    label: "proceedings to which the EU Regulation as it has effect in the law of the United Kingdom does not apply",
  },
  {
    value: "noi.proceedings.4",
    label:
      "secondary proceedings under Regulation (EU) 2015/848 of the European Parliament and of the Council on insolvency proceedings",
  },
];

export default function PageForm({
  accessToken,
  documentId,
  data,
}: {
  accessToken: string | undefined;
  documentId: string;
  data: GetNoticeOfIntention6Response["data"];
}) {
  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [selectedOption, setSelectedOption] = useState(data.proceedings || "");
  const [proceedingsReason, setProceedingsReason] = useState(data.proceedingsReason || "");

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "" || proceedingsReason === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/6`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentId}/7`;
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
          {options.map((option, i) => (
            <RadioField key={i}>
              <Radio value={option.value} />
              <Label>{option.label}</Label>
            </RadioField>
          ))}
        </RadioGroup>
      </Fieldset>
      <Field>
        <Label>Why?</Label>
        <Textarea
          onChange={(event) => setProceedingsReason(event.target.value)}
          name="ProceedingsReason"
          value={proceedingsReason}
        />
      </Field>
      <Button type="submit" disabled={selectedOption === "" || proceedingsReason === ""}>
        Continue
      </Button>
    </form>
  );
}
