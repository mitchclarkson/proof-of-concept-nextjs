import { getNoticeOfIntentionDocumentData } from "@/services";
import { getAccessToken } from "@auth0/nextjs-auth0";
import NoticeOfIntentionStage6Form from "./form";

export default async function Page({ params }: { params: { documentId: string } }) {
  const { accessToken } = await getAccessToken();
  const { documentData } = await getNoticeOfIntentionDocumentData(accessToken, params.documentId);

  return <NoticeOfIntentionStage6Form accessToken={accessToken} documentData={documentData} />;
}

// TODO: Work out Directors stuff.
// When a Notice of Intention is created, I can work out the following information:
// IsMoratorium (for DB)
// IsArticle12Undertaking (for DB)
// Directors (to show to the client)
// Ideally, I shouldn't wait for all of this to happen before loading the first page.

// TODO: Nice-to-have – 'translation' strings for long values (e.g. proceedings). I should store these values in some DOTNET store (so there's no lookup).
