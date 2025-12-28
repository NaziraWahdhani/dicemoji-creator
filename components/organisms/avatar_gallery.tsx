import Link from "next/link";
import AvatarImage from "../atoms/avatar_image";

export default function AvatarGallery() {
  const seeds = Array.from({ length: 20 }, (_, i) => `avatar-${i + 1}`);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-8 md:gap-18 lg:gap-30">
      {seeds.map((seed) => (
        <Link key={seed} href={`/avatar/${seed}`}>
          <AvatarImage seed={seed} size={120} />
        </Link>
      ))}
    </div>
  );
}
