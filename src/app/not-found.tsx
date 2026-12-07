import Link from "next/link";
import SiteLayout from "./(site)/layout";

/** 404 for unmatched URLs, shown with the normal site header and footer. */
export default function NotFound() {
  return (
    <SiteLayout>
      <section className="container py-24 text-center">
        <h1 className="text-3xl font-bold text-brand-blue">Page not found</h1>
        <p className="mt-3 text-gray-600">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-brand-blue px-5 py-3 font-semibold text-white hover:bg-brand-blue-hover"
        >
          Back to home
        </Link>
      </section>
    </SiteLayout>
  );
}
