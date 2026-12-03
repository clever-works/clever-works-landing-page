import "../globals.css";
import { buildMetadata, SiteShell } from "@/lib/site-shell";

export { viewport } from "@/lib/site-shell";
export const metadata = buildMetadata("en");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
