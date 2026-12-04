import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1] flex flex-col">
      <Navbar />
      <main className="noon-container flex-1 flex flex-col justify-center py-36">
        <p className="font-mono text-[14px] text-[#c85a32] mb-3">404</p>
        <h1 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] font-normal tracking-[-0.04em] mb-5">
          Page not found.
        </h1>
        <p className="text-[16px] md:text-[19px] text-[#a3a39e] max-w-md mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div>
          <Link
            href="/"
            className="noon-pill-primary inline-flex items-center h-11 px-7 text-base font-medium"
          >
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
