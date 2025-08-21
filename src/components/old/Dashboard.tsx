import ButtonCreateNewDocument from "./ButtonCreateNewDocument";

export default function Dashboard() {
  return (
    <div>
      <div className="pb-8">
        <h1 className="font-bold text-2xl text-slate-800">Dashboard</h1>
      </div>
      <div className="bg-white border border-slate-200 rounded-sm shadow-sm">
        <div className="border-b-2 border-slate-200 flex flex-wrap gap-4 items-center justify-between px-4 py-4">
          <div>
            <h2 className="font-bold mb-2 text-lg text-slate-800">Documents</h2>
            <p className="text-slate-600 text-sm">
              Documents are stored for 24 hours before being permanently deleted.
            </p>
          </div>
          <ButtonCreateNewDocument />
        </div>
        {/* foreach document */}
        <div className="border-b last:border-b-0 border-b-slate-200 px-4 py-6">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div>
              <div className="flex mb-1 gap-4 items-center">
                <h3 className="font-bold text-slate-800">Notice of intention – 12345678</h3>
                <div className="bg-green-50 border border-green-200 inline-block px-2 py-0.5 rounded-full text-green-700 text-xs">
                  Complete
                </div>
              </div>
              <div>
                <span className="text-slate-600 text-xs">Naughty Company • Expires in 12 hours 03 minutes</span>
              </div>
            </div>
            <button className="bg-slate-50 border border-slate-300 font-bold inline-block px-4 py-2 rounded-sm text-slate-950 text-sm">
              Download
            </button>
          </div>
        </div>
        <div className="border-b last:border-b-0 border-b-slate-200 px-4 py-6">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div>
              <div className="flex mb-1 gap-4 items-center">
                <h3 className="font-bold text-slate-800">Notice of intention – 12345678</h3>
                <div className="bg-yellow-50 border border-yellow-200 inline-block px-2 py-0.5 rounded-full text-yellow-700 text-xs">
                  In Progress
                </div>
              </div>
              <div>
                <span className="text-slate-600 text-xs">Naughty Company • Expires in 23 hours 57 minutes</span>
              </div>
            </div>
            <button className="bg-slate-50 border border-slate-300 font-bold inline-block px-4 py-2 rounded-sm text-slate-950 text-sm">
              Edit
            </button>
          </div>
        </div>
        <div className="border-b last:border-b-0 border-b-slate-200 px-4 py-6">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div>
              <div className="flex mb-1 gap-4 items-center">
                <h3 className="font-bold text-slate-800">Notice of intention – 12345678</h3>
                <div className="bg-red-50 border border-red-200 inline-block px-2 py-0.5 rounded-full text-red-700 text-xs">
                  Permanently Deleted
                </div>
              </div>
              <div>
                <span className="text-slate-600 text-xs">Naughty Company • Expired</span>
              </div>
            </div>
          </div>
        </div>
        {/* /foreach */}
      </div>
    </div>
  );
}
