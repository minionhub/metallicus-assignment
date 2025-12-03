"use client";

import { useState } from "react";

type TabType = "TVL" | "APY";

interface TabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="flex gap-2 mb-6 sm:mb-8 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
      <button
        onClick={() => onTabChange("TVL")}
        className={`px-4 sm:px-6 py-2 sm:py-3 font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
          activeTab === "TVL"
            ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`}
      >
        TVL
      </button>
      <button
        onClick={() => onTabChange("APY")}
        className={`px-4 sm:px-6 py-2 sm:py-3 font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
          activeTab === "APY"
            ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`}
      >
        APY
      </button>
    </div>
  );
}
