import Image from "next/image";
import type { ReactNode } from "react";

type HeroProps = {
  image: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  as?: "h1" | "h2";
  padding?: string;
  imagePosition?: string;
  children?: ReactNode;
};

export default function Hero({
  image,
  eyebrow,
  title,
  text,
  as = "h1",
  padding = "py-14 md:py-20",
  imagePosition,
  children,
}: HeroProps) {
  const Heading = as;

  return (
    <div className="heroBg relative overflow-hidden">
      <div className="hero-img" aria-hidden="true">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      </div>
      <div className={`relative max-w-7xl mx-auto px-5 ${padding}`}>
        <p className="text-sm font-medium text-tech flex items-center gap-3">
          <span className="w-10 h-px bg-tech"></span>
          {eyebrow}
        </p>
        <Heading className="mt-4 text-3xl md:text-5xl leading-tight max-w-2xl">
          {title}
        </Heading>
        {text && (
          <p className="mt-4 t2 max-w-lg leading-relaxed">{text}</p>
        )}
        {children}
      </div>
    </div>
  );
}
