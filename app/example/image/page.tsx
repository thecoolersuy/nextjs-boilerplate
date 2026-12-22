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
      <Image
        src="https://media1.tenor.com/m/pxtzK-3cSr0AAAAd/dancing-dog-ai.gif"
        height={708}
        width={502}
        alt="A dog dancing in front of a fish tank"
      />
      <img src="/dogesh.jpg" alt="Placeholder"></img>
    </div>
  );
}
