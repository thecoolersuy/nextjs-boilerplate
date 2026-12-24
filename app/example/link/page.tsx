import Link from "next/link";

export default function Page() {
  return (
    <div>
      <a href="/example/image" className="btn btn-primary">
        Go to Image
      </a>
      <br />
      <br />
      <Link href="/example/image" className="btn btn-secondary">
        Go to Image{" "}
      </Link>
    </div>
  );
}
