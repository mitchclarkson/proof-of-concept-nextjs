import { NoticeOfIntentionHeader } from "@/components/NoticeOfIntentionHeader";
import type { GetNoticeOfIntention3Response } from "@/types";
import { getAccessToken } from "@auth0/nextjs-auth0";
import PageForm from "./PageForm";

async function getNoticeOfIntention3Response(accessToken: string | undefined, documentId: string) {
  const response = await fetch(`http://localhost:5027/notice-of-intention/${documentId}/3`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return (await response.json()) as GetNoticeOfIntention3Response;
}

export default async function Page({ params }: { params: { documentId: string } }) {
  const { accessToken } = await getAccessToken();
  const { cache, data } = await getNoticeOfIntention3Response(accessToken, params.documentId);

  return (
    <>
      <NoticeOfIntentionHeader documentId={params.documentId} companyName={cache.companyName} />
      <PageForm accessToken={accessToken} documentId={params.documentId} administrators={data.administrators} />
    </>
  );
}
