import "./globals.css";
export const metadata = { title: "Gosha-e-tanhayi — A Small Sanctuary for the Written Word", description: "Stories, fragments and observations gathered with care." };
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
