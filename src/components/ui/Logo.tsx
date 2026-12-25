
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/utils/cn";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Nishal.org - Home"
      className={cn(
        "group inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        className
      )}
    >
      <Image
        src="/images/logo/nishal-logo.png"
        alt="Nishal.org"
        width={260}
        height={80}
        priority
        sizes="(max-width: 639px) 150px, (max-width: 1023px) 180px, (max-width: 1535px) 210px, 240px"
        className="h-auto w-[150px] object-contain sm:w-[180px] lg:w-[210px] 2xl:w-[240px]"
      />
    </Link>
  );
}
