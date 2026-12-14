import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  image: string;
  title: string;
  description?: string;
  href?: string;
  variant?: "detail" | "label";
  imagePosition?: string;
};

export default function ProjectCard({
  image,
  title,
  description,
  href,
  variant = "detail",
  imagePosition,
}: ProjectCardProps) {
  const card = (
    <>
      <div className="relative h-32 md:h-36" aria-hidden="true">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 768px) 25vw, 50vw"
          className="zoom-img object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      </div>
      {variant === "label" ? (
        <p className="bg-deep text-white text-sm px-3 py-2">{title}</p>
      ) : (
        <div className="p-4">
          <h3 className="text-sm">{title}</h3>
          {description && <p className="text-xs t2 mt-1">{description}</p>}
        </div>
      )}
    </>
  );

  const className = "group bg-card border bd rounded-xl overflow-hidden card-hover h-full block";

  return href ? (
    <Link href={href} className={className}>
      {card}
    </Link>
  ) : (
    <article className={className}>{card}</article>
  );
}
