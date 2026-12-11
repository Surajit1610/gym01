import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({src:"../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2",variable:"--display",weight:"800",display:"swap"});
const body = localFont({src:"../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",variable:"--body",weight:"200 800",display:"swap"});
const title = "IRONFORM FITNESS | Train with purpose";
const description = "Explore strength training, conditioning, coaching and sample memberships at IRONFORM FITNESS.";
export const metadata: Metadata = {metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"),title,description,openGraph:{title,description,type:"website",siteName:"IRONFORM FITNESS",images:[{url:"/images/hero.webp",alt:"Illustrative photograph of a man deadlifting a barbell"}]},robots:{index:false,follow:true}};
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en-IN" className={display.variable+" "+body.variable}><body>{children}</body></html>;
}
