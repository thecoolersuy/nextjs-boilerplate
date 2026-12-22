import Image from "next/image";

export default function Page() {
  return (
    <div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUF13E4CIQyibAhcSGrvSr-cLy3AQGXXRTtbMZRn6GhLuBAU-N6pZxHtw&s=10"
        alt="Placeholder"
      ></img>
      <Image
        src="https://media.tenor.com/m3r_8NhxM9MAAAAe/cat-clapping-ai-cat-clapping.png"
        height={700}
        width={500}
        alt="Placeholder"
      />
      <img
        src="/dogesh.jpg"
        alt="Placeholder"
      ></img>
    </div>
  );
}
