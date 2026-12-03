"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type ScrollLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export default function ScrollLink({ href, onClick, ...props }: ScrollLinkProps) {
  const pathname = usePathname();
  const hash = href.startsWith("/#") ? href.slice(1) : href.startsWith("#") ? href : null;
  const destination = hash && href.startsWith("#") && pathname !== "/" ? `/${hash}` : href;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!hash || event.defaultPrevented || pathname !== "/") return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
  };

  return <Link href={destination} onClick={handleClick} {...props} />;
}
