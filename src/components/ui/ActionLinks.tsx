import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import type { Topic } from "@/lib/contact";

interface Props {
  children: ReactNode;
  className?: string;
}

/** Opens the contact page with the topic already chosen. */
export function ContactLink({ topic, children, className }: Props & { topic: Topic }) {
  return (
    <Link href={`/contact?topic=${topic}`} className={className}>
      {children}
    </Link>
  );
}

/** Goes to the app's sign-up when configured, otherwise to a trial request. */
export function TrialLink({ children, className }: Props) {
  if (site.appUrl)
    return (
      <a href={`${site.appUrl}/signup`} className={className}>
        {children}
      </a>
    );
  return (
    <ContactLink topic="trial" className={className}>
      {children}
    </ContactLink>
  );
}

export function SignInLink({ children, className }: Props) {
  if (site.appUrl)
    return (
      <a href={`${site.appUrl}/login`} className={className}>
        {children}
      </a>
    );
  return (
    <Link href="/sign-in" className={className}>
      {children}
    </Link>
  );
}
