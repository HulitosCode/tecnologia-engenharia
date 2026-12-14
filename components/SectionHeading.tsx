type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  variant?: "plain" | "caps";
};

export default function SectionHeading({
  eyebrow,
  title,
  text,
  center,
  variant = "plain",
}: SectionHeadingProps) {
  const eyebrowClass =
    variant === "caps"
      ? "text-xs font-semibold tracking-wide uppercase text-tech"
      : "text-sm font-medium text-tech";

  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && <p className={eyebrowClass}>{eyebrow}</p>}
      <h2 className="mt-2 text-2xl md:text-3xl">{title}</h2>
      {text && <p className="mt-2 text-sm t2">{text}</p>}
    </div>
  );
}
