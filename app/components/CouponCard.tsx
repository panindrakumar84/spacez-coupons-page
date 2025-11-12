"use client";

import { HiOutlineClipboardCopy } from "react-icons/hi";
import toast from "react-hot-toast";

interface CouponCardProps {
  code: string;
  discount: string;
  description: string;
  color: string;
}

export default function CouponCard({
  code,
  discount,
  description,
  color,
}: CouponCardProps) {
  const handleCopy = () => {
    // Fix clipboard error with try-catch
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code);
        toast.success(`Coupon code "${code}" copied!`);
      } else {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = code;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        toast.success(`Coupon code "${code}" copied!`);
      }
    } catch (err) {
      toast.error("Failed to copy code");
    }
  };

  return (
    <div className="bg-spacez-light-orange overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="flex">
        {/* Vertical Price Label */}
        <div
          className={`${color} w-20 flex items-center justify-center relative shrink-0 border-r-2 border-dashed border-spacez-light-orange`}
        >
          <div className="transform -rotate-90 whitespace-nowrap">
            <p className="font-display text-4xl font-bold text-white tracking-tight">
              {discount}
            </p>
          </div>
        </div>

        {/* Content - Full width with border */}
        <div className="flex-1 p-5">
          {/* Header with Code and Copy Button */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <h3 className="text-lg font-semibold text-text-primary">{code}</h3>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-spacez-orange hover:text-spacez-orange/50 transition-colors shrink-0"
            >
              <HiOutlineClipboardCopy className="w-5 h-5" />
              <span className="text-sm font-medium">Copy</span>
            </button>
          </div>

          {/* Description - Full width */}
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            {description}
          </p>

          {/* Divider line */}
          <div className="border-t border-gray-200 mb-5"></div>

          {/* Footer info */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <button className="text-text-primary font-medium hover:underline">
              Read more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
