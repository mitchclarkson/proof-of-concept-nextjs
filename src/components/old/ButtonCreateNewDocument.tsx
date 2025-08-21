"use client";

import { PlusIcon } from "@heroicons/react/16/solid";

export default function ButtonCreateNewDocument() {
  const onClickCreateNewDocument = async () => {
    // TODO: Open a dialog to select between the different types of documents.

    window.location.href = "/notice-of-intention/create";
  };

  return (
    <button
      onClick={onClickCreateNewDocument}
      className="bg-slate-950 font-bold inline-block px-4 py-2 rounded-sm text-white text-sm"
    >
      <PlusIcon />
      Create new
    </button>
  );
}
