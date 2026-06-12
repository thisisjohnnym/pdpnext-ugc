import Image from "next/image";

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  return (
    <header className={`flex w-full items-center justify-between ${className ?? ""}`}>
      <Image
        src="/figma-assets/logo.svg"
        alt="Coach wordmark"
        width={89}
        height={10}
        priority
      />
      <Image
        src="/figma-assets/menu.svg"
        alt="Open navigation menu"
        width={24}
        height={24}
        priority
      />
    </header>
  );
}
