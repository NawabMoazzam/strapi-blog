"use client";

import dynamic from "next/dynamic";
import { ThemeProvider } from "@/components/theme-provider";

const NextTopLoader = dynamic(() => import("nextjs-toploader"), {
  ssr: false,
});

export function ClientProviders({
  children,
  header,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <NextTopLoader color="var(--primary)" showSpinner={false} />
      {header}
      {children}
    </ThemeProvider>
  );
}
