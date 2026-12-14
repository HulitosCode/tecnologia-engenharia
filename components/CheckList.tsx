import { Icon } from "./Icons";

type CheckListProps = {
  items: string[];
  variant?: "inline" | "circle";
  className?: string;
  iconClassName?: string;
};

export default function CheckList({
  items,
  variant = "inline",
  className,
  iconClassName,
}: CheckListProps) {
  const listClass =
    className ??
    (variant === "circle"
      ? "mt-5 space-y-2 text-sm"
      : "mt-3 grid sm:grid-cols-2 gap-y-1 text-sm");

  return (
    <ul className={listClass}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          {variant === "circle" ? (
            <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-tech">
              <Icon id="i-chk" className="w-3 h-3 text-white" />
            </span>
          ) : (
            <Icon
              id="i-chk"
              className={iconClassName ?? "w-4 h-4 mt-0.5 text-tech shrink-0"}
            />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}
