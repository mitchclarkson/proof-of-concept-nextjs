"use client";

import { Button } from "@/components/button";
import { Text } from "@/components/text";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";
import { usePathname } from "next/navigation";
import { NoticeOfIntentionProgressSteps } from "./NoticeOfIntentionProgressSteps";

export default function NoticeOfIntentionProgress({ documentId }: { documentId: string }) {
  const pathname = usePathname();
  const currentStep = parseInt(pathname.split("/")[3]);

  return (
    <>
      <div className="mb-5">
        <NoticeOfIntentionProgressSteps currentStep={currentStep} />
      </div>
      <div className="flex items-center justify-between mb-10">
        <Button href={currentStep > 1 ? `/notice-of-intention/${documentId}/${currentStep - 1}` : `/`} outline>
          <ChevronLeftIcon />
          Back
        </Button>
        <Text>Step {currentStep} / 10</Text>
      </div>
    </>
  );
}
