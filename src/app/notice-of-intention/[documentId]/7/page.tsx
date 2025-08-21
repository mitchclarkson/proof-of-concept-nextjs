import { NoticeOfIntentionHeader } from "@/components/NoticeOfIntentionHeader";
import type { GetNoticeOfIntention7Response } from "@/types";
import { getAccessToken } from "@auth0/nextjs-auth0";
import PageForm from "./PageForm";

async function getNoticeOfIntention7Response(accessToken: string | undefined, documentId: string) {
  const response = await fetch(`http://localhost:5027/notice-of-intention/${documentId}/7`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return (await response.json()) as GetNoticeOfIntention7Response;
}

export default async function Page({ params }: { params: { documentId: string } }) {
  const { accessToken } = await getAccessToken();
  const { cache, data } = await getNoticeOfIntention7Response(accessToken, params.documentId);

  return (
    <>
      <NoticeOfIntentionHeader documentId={params.documentId} companyName={cache.companyName} />
      <PageForm accessToken={accessToken} documentId={params.documentId} data={data} />
    </>
  );
}
