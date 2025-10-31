import Header from "@/src/Header";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>메인 레이아웃</header>
        <Header />
        {children}
      </body>
    </html>
  );
}
