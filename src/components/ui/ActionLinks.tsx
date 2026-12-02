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

/** Books a demo via the contact form. There is no self-serve trial or signup to link to instead. */
export function DemoLink({ children, className }: Props) {
  return (
    <ContactLink topic="demo" className={className}>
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
