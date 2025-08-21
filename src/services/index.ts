import { getSession } from "@auth0/nextjs-auth0";

// export async function getNoticeOfIntentionDocumentData(accessToken: string | undefined, documentId: string) {
//   const response = await fetch(`http://localhost:5027/notice-of-intention/${documentId}`, {
//     method: "GET",
//     headers: {
//       Authorization: `Bearer ${accessToken}`,
//     },
//   });

//   return (await response.json()) as GetNoticeOfIntentionDocumentDataResponse;
// }

export async function getUser() {
  const session = await getSession();

  if (!session) {
    throw new Error("Authentication is required. Is the middleware working?");
  }

  return session.user;
}
