// "use client";

// import Image from "next/image";
// import toast from "react-hot-toast";

// interface GiftCardProps {
//   brand: string;
//   amount: number;
//   logo: string;
//   color: string;
//   description: string;
// }

// export default function GiftCard({
//   brand,
//   amount,
//   logo,
//   color,
//   description,
// }: GiftCardProps) {
//   const handleCollect = () => {
//     toast.success(`${brand} gift card collected successfully!`);
//   };

//   return (
//     <div className="bg-spacez-light-orange overflow-hidden shadow-sm hover:shadow-md transition-shadow">
//       <div className="flex gap-3">
//         {/* Vertical Amount Label */}
//         <div className={`${color} w-20 flex items-center justify-center`}>
//           <div className="transform -rotate-90 whitespace-nowrap">
//             <p className="font-display text-2xl font-bold text-white tracking-tight">
//               ₹{amount.toLocaleString()}
//             </p>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="flex-1 py-4 pr-4">
//           <div className="flex items-start justify-between gap-3">
//             <div className="flex-1">
//               <div className="flex items-center gap-3 mb-2">
//                 <div className="w-10 h-10 relative bg-gray-100 rounded">
//                   <Image
//                     src={logo}
//                     alt={brand}
//                     fill
//                     className="object-contain p-1"
//                   />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900">{brand}</h3>
//               </div>
//               <p className="text-sm text-gray-600 leading-relaxed mb-3">
//                 {description}
//               </p>
//               <button className="text-sm text-spacez-orange font-medium hover:underline">
//                 Read more
//               </button>
//             </div>

//             {/* Collect Button */}
//             <button
//               onClick={handleCollect}
//               className="px-4 py-1.5 text-spacez-orange hover:bg-orange-100 transition-colors text-sm font-medium"
//             >
//               Collect
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import toast from "react-hot-toast";

interface GiftCardProps {
  brand: string;
  amount: number;
  logo: string;
  color: string;
  description: string;
}

export default function GiftCard({
  brand,
  amount,
  logo,
  color,
  description,
}: GiftCardProps) {
  const handleCollect = () => {
    toast.success(`${brand} gift card collected successfully!`);
  };

  return (
    <div className="bg-spacez-light-orange overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="flex">
        {/* Vertical Amount Label */}
        <div
          className={`${color} w-20 flex items-center justify-center shrink-0
          border-r-2 border-dashed border-spacez-light-orange `}
        >
          <div className="transform -rotate-90 whitespace-nowrap ">
            <p className="font-display text-4xl font-bold text-white tracking-tight">
              ₹{amount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Content - with dashed border */}
        <div className="flex-1 p-5">
          {/* Header with Brand Logo, Name and Collect Button */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 relative shrink-0">
                <Image src={logo} alt={brand} fill className="object-contain" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">{brand}</h3>
            </div>

            <button
              onClick={handleCollect}
              className="text-sm text-spacez-orange font-medium hover:text-spacez-orange/50 transition-colors shrink-0"
            >
              Collect
            </button>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            {description}
          </p>

          {/* Divider line */}
          <div className="border-t border-gray-200 mb-5"></div>

          {/* Footer - Read more link */}
          <button className="text-sm text-spacez-orange font-medium hover:underline">
            Read more
          </button>
        </div>
      </div>
    </div>
  );
}
