import { getAccessToken } from "@auth0/nextjs-auth0";
import Form from "./form";

export default async function NoticeOfIntentionCreate() {
  const { accessToken } = await getAccessToken();

  return <Form accessToken={accessToken} />;
}
