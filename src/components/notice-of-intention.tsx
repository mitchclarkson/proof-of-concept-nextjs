"use client";

import { Button } from "@/components/button";
import { Steps } from "@/components/steps";
import { Text } from "@/components/text";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";
import { usePathname } from "next/navigation";

export function NoticeOfIntentionHeader({ documentId }: { documentId: string }) {
  const pathname = usePathname();
  const currentStep = parseInt(pathname.split("/")[3]);

  return (
    <>
      <div className="mb-5">
        <Steps currentStep={currentStep} />
      </div>
      <div className="flex items-center justify-between mb-10">
        <Button href={currentStep > 1 ? `/notice-of-intention/${documentId}/${currentStep - 1}` : `/`} outline>
          <ChevronLeftIcon />
          Back
        </Button>
        <Text>Step {currentStep} / 8</Text>
      </div>
    </>
  );
}
