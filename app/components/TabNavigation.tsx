"use client";

import { useState } from "react";

type Tab = "coupons" | "giftcards" | "payment";

export default function TabNavigation() {
  const [activeTab, setActiveTab] = useState<Tab>("coupons");

  const tabs = [
    { id: "coupons" as Tab, label: "Coupons" },
    { id: "giftcards" as Tab, label: "Giftcards" },
    { id: "payment" as Tab, label: "Payment Offers" },
  ];

  const handleTabClick = (tabId: Tab) => {
    setActiveTab(tabId);

    // Scroll to section
    const section = document.getElementById(tabId);
    if (section) {
      const headerOffset = 120; // Header + TabNav height
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 sticky top-[57px] z-40">
      <div className="max-w-md mx-auto">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex-1 py-3 px-4 text-sm transition-colors relative ${
                activeTab === tab.id
                  ? "text-text-primary font-semibold"
                  : "text-text-secondary "
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-text-primary" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
