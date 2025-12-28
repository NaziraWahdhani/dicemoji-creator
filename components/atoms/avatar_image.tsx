export default function AvatarImage({
  seed,
  size = 200,
}: {
  seed: string;
  size?: number;
}) {
  const src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(
    seed
  )}&randomizeIds=false`;

  return (
    <img
      src={src}
      alt={`Avatar ${seed}`}
      width={size}
      height={size}
    />
  );
}
