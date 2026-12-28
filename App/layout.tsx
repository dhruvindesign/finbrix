import "@fontsource/hedvig-letters-serif";
import "@fontsource/hedvig-letters-sans";
import "./globals.css";
export const metadata = { title: "Finbrix: clearer business finances", description: "Financial management for small businesses and freelancers." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
