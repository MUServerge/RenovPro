"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { langOf, localize } from "./i18n";

// next/link that keeps the visitor in the current language.
export default function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  return <NextLink href={localize(langOf(usePathname() ?? ""), href)} {...rest} />;
}
