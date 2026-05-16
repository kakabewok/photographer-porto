"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/studio")) return null;

  return (
    <footer className="py-12 border-t border-accent mt-24">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <Link href="/" className="font-serif text-2xl tracking-tight block mb-2">
            Studio.
          </Link>
          <p className="text-sm opacity-60">
            &copy; {new Date().getFullYear()} Studio. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="opacity-60 hover:opacity-100 transition-opacity font-serif">
            Instagram
          </a>
          <a href="#" className="opacity-60 hover:opacity-100 transition-opacity font-serif">
            Twitter
          </a>
          <a href="mailto:hello@studio.com" className="opacity-60 hover:opacity-100 transition-opacity">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
