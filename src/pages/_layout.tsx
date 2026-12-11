import "../styles.css";

import type { ReactNode } from "react";
import { Providers } from "@/components/providers";

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Portfolio</title>
      <meta name="description" content="A minimal portfolio of projects." />
      <Providers>{children}</Providers>
    </>
  );
}

export const getConfig = async () =>
  ({
    render: "static",
  }) as const;
