import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Home-page section links use a plain anchor, so the browser fires `hashchange`
 * and repeat clicks scroll again. Everything else is routed on the client.
 */
export function NavAnchor({ href, ...props }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  return href.includes("#") ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}
