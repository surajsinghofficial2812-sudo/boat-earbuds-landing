import type { Metadata } from "next";

/**
 * GitHub Pages cannot send HTTP redirects, so the site root forwards to the
 * landing page with a meta refresh (React hoists the <meta> into <head>).
 * The relative URL keeps the repository base path.
 */
export const metadata: Metadata = {
  title: "Best boAt earbuds guide (student concept)",
  robots: { index: false, follow: true },
};

export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=best-boat-earbuds/" />
      <main className="grid min-h-dvh place-items-center p-8 text-center">
        <p className="text-lg">
          Opening the guide…{" "}
          <a href="best-boat-earbuds/" className="font-semibold underline underline-offset-4">
            Best boAt earbuds for every budget
          </a>
        </p>
      </main>
    </>
  );
}
