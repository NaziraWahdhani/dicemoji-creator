"use client";

import AvatarGallery from "../../components/organisms/avatar_gallery";
import Link from "next/link";
import Image from "next/image";

export default function GalleryPage() {
  return (
    <>
      <header className="sticky top-0 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo + Title */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/" className="flex items-center gap-2 sm:gap-3">
              <Image className=" rounded-full"
                src="/logo.jpg"
                alt="Dicemoji Logo"
                width={36}
                height={36}
              />
              <span className="font-extrabold text-base sm:text-lg text-purple-600">
                Dicemoji Creator
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium">
            <Link
              href="/"
              className="text-purple-700 font-semibold hover:text-purple-500 transition"
            >
              Home
            </Link>
            <Link
              href="/generate"
              className="text-purple-700 font-semibold hover:text-purple-500 transition"
            >
              Generate
            </Link>
            <Link
              href="/gallery"
              className="text-purple-700 font-semibold hover:text-purple-500 transition"
            >
              Gallery
            </Link>
          </nav>
        </div>
      </header>
      <main className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 bg-gradient-to-br from-pink-200 via-yellow-100 to-blue-200">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold m-5 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">Gallery Avatar</h1>
        <AvatarGallery />
      </main>
    </>
  );
}
