"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import AvatarImage from "../../../components/atoms/avatar_image";

export default function AvatarDetail() {
  const params = useParams();
  const seed = params.seed as string;

  // 🔽 URL avatar (HARUS SAMA dengan AvatarImage)
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
    seed
  )}`;

  const downloadAvatar = async () => {
    try {
      const res = await fetch(avatarUrl);
      const blob = await res.blob();

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${params.seed}.svg`;
      a.click();

      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Gagal mengunduh avatar");
      console.error(err);
    }
  };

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
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold m-5 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">Detail Avatar</h1>
        <AvatarImage seed={seed} size={300} />
        <div className="flex flex-col sm:flex-row mt-7 gap-5">
          <button
            onClick={downloadAvatar}
            className="inline-flex justify-center items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-purple-500 text-white font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            ⬇️ Download
          </button>
          <Link
            href="/gallery"
            className="inline-flex justify-center items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-purple-500 text-white font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            ⬅️ Kembali
          </Link>
        </div>
      </main>
    </>
  );
}
