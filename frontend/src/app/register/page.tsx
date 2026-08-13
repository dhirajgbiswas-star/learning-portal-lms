import { Suspense } from "react";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 block text-center text-lg font-bold text-brand-700">
          Learning Portal
        </Link>
        <Suspense fallback={<div className="card">Loading…</div>}>
          <AuthForm mode="register" />
        </Suspense>
      </div>
    </main>
  );
}
