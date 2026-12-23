import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safwan Adnan",
  description: "Co-founder and CEO of Workflow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
