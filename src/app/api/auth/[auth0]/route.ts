import { handleAuth, handleLogin, handleLogout } from "@auth0/nextjs-auth0";
import { NextApiRequest, NextApiResponse } from "next";

export const GET = handleAuth({
  async signup(request: NextApiRequest, response: NextApiResponse) {
    if (!request.url) {
      return response.status(400).end("No URL"); // TODO: Review this.
    }

    const url = new URL(request.url, `http://${request.headers.host}`);
    const email = url.searchParams.get("email") || "";
    return await handleLogin(request, response, {
      authorizationParams: { screen_hint: "signup", login_hint: email },
    });
  },
  // login: handleLogin({
  //   authorizationParams: {
  //     audience: process.env.AUTH0_AUDIENCE,
  //   },
  // }),
});

// TODO
// 1) Set up a manual company ID in our own database.
// 2) Pass 'company' as a param to registration handler.
// 3) Pre-registration action takes 'company' param and sends it to an endpoint in our .NET API (localhost won't work, do I now need to host a dev server? :( ???)
// 4) .NET API compares 'company' to our 'company' table.
// 5) If there's a PK match, compare submitted email address to domain in our DB.
// 6) If both match, return true, else return false.
// 7) Auth0 accepts/denies registration based on returned true/false.

// TODO: Get a Company ID of some sort (not the company number – make a `openssl rand -hex 32` thingy) and check it against our own database.

// Company
// ID (specified at creation time).
// Company Number
// Company Name
