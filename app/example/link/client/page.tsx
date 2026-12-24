"use client";

import { useRouter } from "next/navigation";

//hooks, userinteraction, state management
export default function Page() {
  const router = useRouter();
  const handleClick = () => {
    router.push("/example/image");
  };
  return (
    <div>
      <button onClick={handleClick} className="btn btn-primary">
        Go to Image
      </button>
    </div>
  );
}
