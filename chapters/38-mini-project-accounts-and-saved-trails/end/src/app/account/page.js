import { Suspense } from "react";
import AccountPanel from "@/components/AccountPanel";

export const metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <main className="mx-auto max-w-md p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Your account</h1>
      <Suspense fallback={<p className="mt-4">Loading...</p>}>
        <AccountPanel />
      </Suspense>
    </main>
  );
}
