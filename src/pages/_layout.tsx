import "../styles.css";

import type { ReactNode } from "react";
import { Providers } from "@/components/providers";

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Portfolio</title>
        <meta name="description" content="A minimal portfolio of projects." />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

export const getConfig = async () =>
  ({
    render: "static",
  }) as const;