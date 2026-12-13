import localFont from "next/font/local";
import { profile } from "./data/portfolio";
import "./style.css";

const kalam = localFont({
  src: "../node_modules/@fontsource/kalam/files/kalam-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  preload: true,
  variable: "--font-kalam",
});

export const viewport = { themeColor: "#dedcd9" };

export const metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `Web apps and desktop tools built by ${profile.name}.`,
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={kalam.variable} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if(localStorage.theme === 'dark') document.documentElement.dataset.theme = 'dark' } catch {}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
