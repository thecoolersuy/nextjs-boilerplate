"use client";

import { useState } from "react";
import { useEffect } from "react";

export default function Page() {
  const [num, setNum] = useState(0);
  useEffect(() => {
    setNum(1);
  }, []);
  return (
    <div>
      <div className="p-8 border text-2xl font-bold">Num: {num}</div>
      <button onClick={() => setNum(num + 1)} className="btn btn-primary">
        Increment
      </button>
      <button onClick={() => setNum(num - 1)} className="btn btn-primary">
        Decrement
      </button>
    </div>
  );
}
