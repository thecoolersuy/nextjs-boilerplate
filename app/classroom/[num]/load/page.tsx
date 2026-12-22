import Image from "next/image";

type PageProps = {
  params: Promise<{ num: string }>;
  searchParams: Promise<{
    height?: string | string[];
    width?: string | string[];
  }>;
};

function parseDimension(value: string | string[] | undefined) {
  const dimension = Array.isArray(value) ? value[0] : value;
  if (dimension === undefined) return 100;

  const parsed = Number(dimension);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export default async function Page({ params, searchParams }: PageProps) {
  const [{ num }, query] = await Promise.all([params, searchParams]);
  const count = Number(num);
  const height = parseDimension(query.height);
  const width = parseDimension(query.width);

  if (!Number.isSafeInteger(count) || count < 1) {
    return <p>The route number must be a positive integer.</p>;
  }

  if (height === null || width === null) {
    return <p>Height and width must be positive integers.</p>;
  }

  return (
    <div>
      {Array.from({ length: count }, (_, index) => (
        <Image
          key={index}
          src="https://media.tenor.com/m3r_8NhxM9MAAAAe/cat-clapping-ai-cat-clapping.png"
          height={height}
          width={width}
          alt="A cat clapping"
        />
      ))}
    </div>
  );
}
