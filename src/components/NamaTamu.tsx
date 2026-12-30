"use client";

import { useNamaTamu } from "@/lib/tamu";

export function NamaTamu({ bawaan }: { bawaan: string }) {
  return <>{useNamaTamu() || bawaan}</>;
}
