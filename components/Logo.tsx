import Link from "next/link";
import Image from "next/image";

export default function Logo({ className = "", locale = "en" }: { className?: string; locale?: string }) {
  return (
    <Link href={`/${locale}`} className={`flex items-center ${className}`}>
      <Image
        src="/images/logo.jpg"
        alt="EGM Consultant"
        width={160}
        height={60}
        className="h-20 w-auto object-contain"
        priority
      />
    </Link>
  );
}
