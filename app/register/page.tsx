import type { Metadata } from "next";
import Form from "./form";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: "Register | Tropical Landscaping Co",
  description: "Create your Tropical Landscaping account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function RegisterPage() {
  const session = await auth();

  // Prevent authenticated users from registering again
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-tropical-cream px-4 py-12">
      <div className="w-full max-w-md">
        <Form />
      </div>
    </main>
  );
}