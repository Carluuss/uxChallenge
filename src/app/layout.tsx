import Nav from "./components/Nav/Nav";

import { GlobalStyle } from "./styles";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <GlobalStyle />
        <Nav />
        {children}
      </body>
    </html>
  );
}
