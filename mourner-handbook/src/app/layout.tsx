import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "もしゅてちょう - 葬儀後の顧客ステータス管理基盤",
  description: "葬儀社の「葬儀後」の顧客データ空白を埋める、接続型の顧客ステータス管理基盤",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
