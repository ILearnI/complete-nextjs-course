"use client";

import { useRouter } from "next/navigation";

export default function Modal({ children }) {
  const router = useRouter();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div role="dialog" aria-modal="true" className="rounded-2xl bg-white p-6 text-black">
        {children}
        <button onClick={() => router.back()} className="mt-4 text-sm underline">
          Close
        </button>
      </div>
    </div>
  );
}
