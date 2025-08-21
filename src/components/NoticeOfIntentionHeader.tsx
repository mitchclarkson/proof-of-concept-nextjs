import { Badge } from "@/components/badge";
import { Subheading } from "@/components/heading";
import { PropsWithChildren } from "react";
import NoticeOfIntentionProgress from "./NoticeOfIntentionProgress";

export function NoticeOfIntentionHeader({
  documentId,
  companyName,
  children,
}: PropsWithChildren<{ documentId: string; companyName: string }>) {
  return (
    <div>
      <div className="flex items-center gap-x-3 mb-5">
        <Subheading>{companyName}</Subheading>
        <Badge color="zinc">Notice of Intention</Badge>
      </div>
      <NoticeOfIntentionProgress documentId={documentId} />
      {children}
    </div>
  );
}
