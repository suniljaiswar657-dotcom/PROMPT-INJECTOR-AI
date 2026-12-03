import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Prompt Injector AI — Security Workbench", description: "Generate authorized prompt-injection tests and inspect prompts for security risks." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
