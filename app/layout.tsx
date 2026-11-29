import localFont from "next/font/local";
import { Suspense } from "react";
import type { Metadata } from "next";
import Nav from "@/shared/components/layout/Nav";
import Footer from "@/shared/components/layout/Footer";
import "./globals.css";
const geist=localFont({src:"../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",variable:"--font-geist"});
export const metadata: Metadata = { title: "Volt Andino | Tecnología contigo", description: "Descubre el catálogo tecnológico de Volt Andino.", icons:{icon:"/icon.svg"} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es" className={geist.variable}><body><Suspense fallback={<header className="header"><div className="wrap nav">Volt Andino.</div></header>}><Nav/></Suspense><main>{children}</main><Suspense fallback={null}><Footer/></Suspense></body></html>; }
