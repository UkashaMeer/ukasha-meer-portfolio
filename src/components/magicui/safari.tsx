import { cn } from "@/lib/utils";
import Image from "next/image";

interface SafariProps {
  url?: string;
  imageSrc: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export function Safari({
  url,
  imageSrc,
  alt,
  className,
  priority = false,
}: SafariProps) {
  const display = (url || "")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <div
      className={cn(
        "overflow-hidden bg-neutral-200/90 dark:bg-neutral-800",
        className
      )}
    >
      <div className="flex items-center gap-2 px-3 py-2">
        <div className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="mx-auto h-5 max-w-[78%] flex-1 truncate rounded-md bg-white/80 px-2 text-center text-[10px] leading-5 text-muted-foreground dark:bg-black/30">
          {display}
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full bg-background">
        <Image
          src={imageSrc}
          alt={alt || ""}
          fill
          sizes="(max-width: 639px) calc(100vw - 3rem), 388px"
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
