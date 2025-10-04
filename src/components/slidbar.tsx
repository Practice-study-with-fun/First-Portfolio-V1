"use client";



import Carousel from "@/components/ui/carousel";
export function CarouselDemo() {
  const slideData = [
    {
      title: "Mystic Mountains",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/23.png",
    },
    {
      title: "Urban Dreams",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/24.png",
    },
    {
      title: "Neon Nights",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/5.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/13.png",
    },{
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/1.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/2.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/3.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/4.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/5.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/6.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/7.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/8.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/9.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/10.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/11.png",
    },
    {
      title: "Desert Whispers",
      button: "Explore Component",
      src: "https://portfolio-assets-vercel-v1.vercel.app/12.png",
    },
  ];
  return (
    <div className="relative overflow-hidden w-full h-full py-20">
      <Carousel slides={slideData} />
    </div>
  );
}