import type { GetNoticeOfIntention1Response } from "@/types";
import { getAccessToken } from "@auth0/nextjs-auth0";
import NoticeOfIntentionStage1Form from "./form";

async function getData(accessToken: string | undefined, documentId: string) {
  const response = await fetch(`http://localhost:5027/notice-of-intention/${documentId}/1`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return (await response.json()) as GetNoticeOfIntention1Response;
}

export default async function Page({ params }: { params: { documentId: string } }) {
  const { accessToken } = await getAccessToken();
  const { cache, data } = await getData(accessToken, params.documentId);

  return <NoticeOfIntentionStage1Form accessToken={accessToken} cache={cache} data={data} />;
}
