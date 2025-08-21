"use client";

import { Button } from "@/components/button";
import { Fieldset, Label, Legend } from "@/components/fieldset";
import { Radio, RadioField, RadioGroup } from "@/components/radio";
import { Strong, Text, TextLink } from "@/components/text";
import { useAntiforgeryToken } from "@/hooks/useAntiforgeryToken";
import type { GetNoticeOfIntention5Response } from "@/types";
import { FormEventHandler, useState } from "react";

export default function PageForm({
  accessToken,
  documentId,
  cache,
  data,
}: {
  accessToken: string | undefined;
  documentId: string;
  cache: GetNoticeOfIntention5Response["cache"];
  data: GetNoticeOfIntention5Response["data"];
}) {
  const options = [
    {
      value: (cache.isArticle12Undertaking.length !== 0).toString(),
      label: "I agree",
    },
    {
      value: (cache.isArticle12Undertaking.length === 0).toString(),
      label: "I do not agree",
    },
  ];

  const antiforgeryToken = useAntiforgeryToken(accessToken);

  const [selectedOption, setSelectedOption] = useState(
    data.isArticle12Undertaking === null ? "" : cache.isArticle12Undertaking.length !== 0 ? "true" : "false"
  );

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (selectedOption === "") {
      return;
    }

    try {
      await fetch(`http://localhost:5027/notice-of-intention/${documentId}/5`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
        body: new FormData(event.currentTarget),
      });

      window.location.href = `/notice-of-intention/${documentId}/6`;
    } catch (error) {
      // TODO: Stuff.
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-6">
      <input type="hidden" name={antiforgeryToken.name} value={antiforgeryToken.value} />
      <Fieldset>
        <Legend>Do you agree?</Legend>
        <Text>
          InsolvX has determined this <Strong>{cache.isArticle12Undertaking.length !== 0 ? "is" : "is not"}</Strong> an
          Article 1.2 undertaking, based on the{" "}
          <TextLink
            href={`https://find-and-update.company-information.service.gov.uk/company/${cache.companyNumber}#sic-title`}
            target="_blank"
            rel="noopener noreferrer"
          >
            company’s SIC code{cache.isArticle12Undertaking.length !== 0 ? "s" : ""}
          </TextLink>
          .
        </Text>
        <RadioGroup onChange={setSelectedOption} name="IsArticle12Undertaking" value={selectedOption}>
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
