import { getNoticeOfIntentionDocumentData } from "@/services";
import { getAccessToken } from "@auth0/nextjs-auth0";
import NoticeOfIntentionStage8Form from "./form";

export default async function Page({ params }: { params: { documentId: string } }) {
  const { accessToken } = await getAccessToken();
  const { documentData } = await getNoticeOfIntentionDocumentData(accessToken, params.documentId);

  return <NoticeOfIntentionStage8Form accessToken={accessToken} documentData={documentData} />;
}
