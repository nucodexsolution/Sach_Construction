import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | SACH Construction Mastery"
        description="The page you are looking for could not be found."
      />
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F7F6F2] px-4 pt-24 text-center">
        <span className="font-heading text-6xl font-bold text-[#E87832]">
          404
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold text-[#171B20] sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#858B91]">
          The page you are looking for may have been moved or does not exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 bg-[#171B20] px-6 py-3 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#E87832]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Homepage</span>
        </Link>
      </section>
    </>
  );
}
