"use client";

import { useState } from "react";
import AvatarImage from "../atoms/avatar_image";
import AvatarInput from "../molecules/avatar_input";

export default function AvatarGenerator() {
  const [seed, setSeed] = useState("dicemoji");

  return (
    <div className="flex flex-col gap-4 items-center">
      <AvatarImage seed={seed} />
      <AvatarInput onChange={setSeed} />
    </div>
  );
}
