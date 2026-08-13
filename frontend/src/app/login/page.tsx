import { Suspense } from "react";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 block text-center text-lg font-bold text-brand-700">
          Learning Portal
        </Link>
        <Suspense fallback={<div className="card">Loading…</div>}>
          <AuthForm mode="login" />
        </Suspense>
        <DemoHint />
      </div>
    </main>
  );
}

function DemoHint() {
  return (
    <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-white p-3 text-center text-xs text-slate-500">
      Demo accounts (password <span className="font-mono">password123</span>):
      <br />
      admin@lms.test · parent@lms.test · student@lms.test
    </div>
  );
}
