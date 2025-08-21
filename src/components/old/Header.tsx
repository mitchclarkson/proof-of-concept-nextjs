import Link from "next/link";
import { getSession } from "@auth0/nextjs-auth0";

export default async function Header() {
  const session = await getSession();

  return (
    <header className="border-b-2 border-b-slate-200 flex items-center gap-8 justify-between px-4 md:px-8 py-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <Link href="/" className="font-bold text-3xl text-slate-800">
          InsolvX
        </Link>
        <span className="text-sm text-slate-600">Version 0.1.0</span>
      </div>
      {session && session.user ? (
        <div className="flex gap-12 items-center">
          <div className="flex gap-3 items-center">
            <button className="bg-gradient-to-tr from-slate-800 to-slate-700 rounded-full px-4 py-2 text-sm text-white">
              InsolvX <span className="font-semibold">Premium</span>
            </button>
            <span className="text-slate-600 text-sm">Company Name LLP</span>
          </div>
          <a href="/api/auth/logout" className="flex-none text-slate-800 text-sm">
            Log out
          </a>
        </div>
      ) : (
        <a
          href="/api/auth/login"
          className="border-2 border-slate-800 bg-slate-800 flex-none inline-block rounded-sm px-6 py-3 text-slate-50"
        >
          Log in
        </a>
      )}
    </header>
  );
}
