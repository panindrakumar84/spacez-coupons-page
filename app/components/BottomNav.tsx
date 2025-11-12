import {
  HiOutlineSearch,
  HiOutlineTag,
  HiOutlineCalendar,
  HiOutlineHeart,
  HiOutlineUser,
  HiOutlineLogin,
} from "react-icons/hi";

interface BottomNavProps {
  isSignedIn?: boolean;
}

export default function BottomNav({ isSignedIn = false }: BottomNavProps) {
  const navItems = [
    { icon: HiOutlineSearch, label: "Explore" },
    { icon: HiOutlineTag, label: "Offers", active: true },
    { icon: HiOutlineCalendar, label: "Bookings" },
    { icon: HiOutlineHeart, label: "Wishlist" },
    {
      icon: isSignedIn ? HiOutlineUser : HiOutlineLogin,
      label: isSignedIn ? "Profile" : "Sign In",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-md mx-auto px-2">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg transition-colors ${
                  item.active
                    ? "text-spacez-orange"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
