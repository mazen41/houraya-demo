import "./globals.css";
export const metadata = {
  title: "Houraya Accessories | حورية — إكسسوارات استانلس وهدايا | Stainless Accessories & Gifts",
  description: "Houraya Accessories — everyday stainless-steel necklaces, bracelets, rings and gift boxes. Order online, cash on delivery, shipping all over Egypt.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
