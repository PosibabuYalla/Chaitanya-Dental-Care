"use client";

import { LuTriangleAlert } from "react-icons/lu";

interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ message, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/30 backdrop-blur-sm px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white/90 p-8 shadow-2xl ring-1 ring-white/80 backdrop-blur-xl flex flex-col items-center gap-5 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
          <LuTriangleAlert className="h-7 w-7 text-red-500" />
        </span>
        <div>
          <p className="font-display text-lg font-bold text-ink">Are you sure?</p>
          <p className="mt-1 text-sm text-ink-soft">{message}</p>
        </div>
        <div className="flex w-full gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-2xl border border-sky-soft/40 bg-white py-3 text-sm font-semibold text-ink-soft transition hover:border-sky hover:text-ink"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-2xl bg-red-500 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-600 active:scale-95"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
