import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="de">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "4rem 1rem" }}>
        <h1>Seite nicht gefunden / Page not found</h1>
        <p>
          <Link href="/de">Deutsch</Link> · <Link href="/en">English</Link>
        </p>
      </body>
    </html>
  );
}
