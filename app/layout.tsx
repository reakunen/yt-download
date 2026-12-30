import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "YouTube to MP3",
  description: "Convert YouTube videos to MP3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
