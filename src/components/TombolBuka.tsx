"use client";

import { usePanggung } from "./Panggung";
import { kelasTombol } from "./gaya";

export function TombolBuka() {
  const { buka } = usePanggung();
  return (
    <button type="button" onClick={buka} className={`tombol-buka mt-6 ${kelasTombol}`}>
      Buka undangan
    </button>
  );
}
