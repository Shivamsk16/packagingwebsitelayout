"use client";

import { ThemeProvider } from "next-themes";
import { useLenis } from "@/hooks/use-lenis";

function LenisProvider({ children }: { children: React.ReactNode }) {
  useLenis();
  return <>{children}</>;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <LenisProvider>{children}</LenisProvider>
    </ThemeProvider>
  );
}
