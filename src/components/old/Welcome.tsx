export default function Welcome() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h1 className="font-bold my-16 text-5xl text-slate-800">Welcome to InsolvX</h1>
        <a href="/api/auth/login" className="bg-slate-900 inline-block rounded-sm px-9 py-3 text-slate-50">
          Log in
        </a>
      </div>
    </div>
  );
}
