"use server";

import { action } from "./action";

export default function ServerLinkPage() {
  return (
    <form action={action} className="flex flex-col gap-4">
      <button type="submit" className="btn btn-primary">
        Go to the image
      </button>
    </form>
  );
}
