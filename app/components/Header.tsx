import Image from "next/image";
import { HiMenu } from "react-icons/hi";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/images/spacez-logo.png"
            alt="SPACEZ"
            width={80}
            height={24}
            className="h-12 w-auto"
            priority={true}
            // className="h-6 w-40"
            // style={{ width: "110px", height: "24px" }}
          />
        </div>

        {/* Menu Icon */}
        <button
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Menu"
        >
          <HiMenu className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </header>
  );
}
