"use client";

// TODO: Add navigation.

// TODO: In the future, we'll receive 'progress' from the server.
// Progress will consist of ALL steps that have currently been completed.
// User will be able to click through the progress bar to steps that have been previously completed.
// I can also add a tooltip to each step to indicate the question asked.

import { CheckIcon } from "@heroicons/react/20/solid";

export function NoticeOfIntentionProgressSteps({ currentStep }: { currentStep: number }) {
  const steps: string[] = [];
  for (let i = 1; i <= 10; i++) {
    if (i < currentStep) {
      steps.push("complete");
    } else if (i === currentStep) {
      steps.push("current");
    } else {
      steps.push("upcoming");
    }
  }

  return (
    <nav aria-label="Progress" className="relative">
      <div className="absolute left-4 right-4 top-1/2 bg-zinc-300 h-0.5 origin-left -translate-y-px"></div>
      <div
        className="absolute left-4 right-4 top-1/2 bg-zinc-950 h-0.5 origin-left -translate-y-px"
        style={
          {
            "--tw-scale-x": (currentStep - 1) / (steps.length - 1),
          } as React.CSSProperties
        }
      ></div>
      <ol role="list" className="flex items-center justify-between">
        {steps.map((step, i) => (
          <li key={i} className="relative">
            {step === "complete" ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-zinc-950" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950">
                  <CheckIcon className="h-5 w-5 text-white" aria-hidden="true" />
                  <span className="sr-only">Step {i + 1}</span>
                </div>
              </>
            ) : step === "current" ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div
                  className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-950 bg-white"
                  aria-current="step"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-950" aria-hidden="true" />
                  <span className="sr-only">Step {i + 1}</span>
                </div>
              </>
            ) : (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
                  <span className="h-2.5 w-2.5 rounded-full bg-transparent" aria-hidden="true" />
                  <span className="sr-only">Step {i + 1}</span>
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
