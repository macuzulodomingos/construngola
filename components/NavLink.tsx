"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function Current(props: Props) {
  const path = usePathname();
  const current = path === props.href ? "page" : path.startsWith(`${props.href}/`) ? "true" : undefined;
  return <Link {...props} aria-current={current} />;
}

/** A link that marks itself as current. The pathname is URL data, so it resolves behind Suspense. */
export default function NavLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <Current {...props} />
    </Suspense>
  );
}
