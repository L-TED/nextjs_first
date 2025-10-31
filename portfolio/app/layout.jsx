import Header from "@/src/Header";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <header className="m-2 text-lg">홍길동 위키입니다</header>
        {children}
      </body>
    </html>
  );
}
