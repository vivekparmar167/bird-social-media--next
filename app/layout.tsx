import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html  >
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Stories Feed - Bootstrap Version</title>

        {/* <!-- Bootstrap 5 CSS --> */}
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />

        {/* <!-- Font Awesome for Icons --> */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />

        <style>

        </style>
        <link rel="stylesheet" href="style.css" />
      </head>
      <body>

        {children}
      </body>
      <script src="script.js"></script>
    </html>
  );
}
