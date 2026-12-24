import { action } from "./action";

export default async function ServerLinkPage() {
    console.log("ServerLinkPage rendered");
  return (
    <form action={action} className="flex flex-col gap-4">
      <button type="submit" className="btn btn-primary">
        Go to the image
      </button>
    </form>
  );
}
