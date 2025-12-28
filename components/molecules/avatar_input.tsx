"use client";
import { useState } from "react";

export default function AvatarInput({
  onChange,
}: {
  onChange: (value: string) => void;
}) {
  const [value, setValue] = useState("");

  return (
    <input
      type="text"
      placeholder="Masukkan nama / seed"
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onChange(e.target.value);
      }}
      
      className="p-2 rounded-lg text-black focus:outline-none focus:ring focus:ring-pink-300"
    />
  );
}
