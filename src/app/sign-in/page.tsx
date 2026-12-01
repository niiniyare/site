import type { Metadata } from "next";
import { SimplePage } from "@/components/ui/SimplePage";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function SignInPage() {
  return (
    <SimplePage
      eyebrow="Sign in"
      title="No app is connected yet"
      summary="This website does not include accounts or a sign-in service."
      note="Developers: set NEXT_PUBLIC_APP_URL and the Sign in buttons will link to your app's /login page."
    />
  );
}
