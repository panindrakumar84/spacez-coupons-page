"use client";

import Image from "next/image";
import toast from "react-hot-toast";

interface PaymentOfferProps {
  bank: string;
  discount: string;
  description: string;
  logo: string;
}

export default function PaymentOffer({
  bank,
  discount,
  description,
  logo,
}: PaymentOfferProps) {
  const handleReadMore = () => {
    toast.success("Payment offer details loaded!");
  };

  return (
    <div className="bg-spacez-light-orange overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="flex gap-3 ">
        {/* Vertical Discount Label */}
        <div className="bg-spacez-blue w-20 flex items-center justify-center border-r-2 border-dashed border-spacez-light-orange">
          <div className="transform -rotate-90 whitespace-nowrap">
            <p className="font-display text-4xl font-bold text-white tracking-tight ">
              {discount}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 relative bg-gray-100 rounded">
              <Image
                src={logo}
                alt={bank}
                fill
                className="object-contain p-1"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{bank}</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            {description}
          </p>

          {/* Divider line */}
          <div className="border-t border-gray-200 mb-5"></div>
          <button
            onClick={handleReadMore}
            className="text-sm text-spacez-orange font-medium hover:underline"
          >
            Read more
          </button>
        </div>
      </div>
    </div>
  );
}
