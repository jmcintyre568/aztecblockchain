import "./globals.css";

export const metadata = {
  title: "ABG — Aztec Blockchain Group",
  description: "Making SDSU a hub for Web3 talent.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
