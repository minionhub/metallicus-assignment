"use client";

import { useState, useEffect } from "react";
import Tabs from "./components/Tabs";
import TVLChart from "./components/TVLChart";
import APYChart from "./components/APYChart";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import { fetchTVLData, fetchAPYData } from "./lib/api";
import { TVLChartDataPoint, APYChartDataPoint } from "./types";

type TabType = "TVL" | "APY";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("TVL");
  const [tvlData, setTvlData] = useState<TVLChartDataPoint[]>([]);
  const [apyData, setApyData] = useState<APYChartDataPoint[]>([]);
  const [loading, setLoading] = useState({ tvl: true, apy: true });
  const [errors, setErrors] = useState<{ tvl: string | null; apy: string | null }>({
    tvl: null,
    apy: null,
  });

  const loadTVLData = async () => {
    try {
      setLoading((prev) => ({ ...prev, tvl: true }));
      setErrors((prev) => ({ ...prev, tvl: null }));
      const response = await fetchTVLData();
      setTvlData(response.chartData);
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        tvl: error instanceof Error ? error.message : "Failed to load TVL data",
      }));
    } finally {
      setLoading((prev) => ({ ...prev, tvl: false }));
    }
  };

  const loadAPYData = async () => {
    try {
      setLoading((prev) => ({ ...prev, apy: true }));
      setErrors((prev) => ({ ...prev, apy: null }));
      const response = await fetchAPYData();
      setApyData(response.chartData);
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        apy: error instanceof Error ? error.message : "Failed to load APY data",
      }));
    } finally {
      setLoading((prev) => ({ ...prev, apy: false }));
    }
  };

  useEffect(() => {
    loadTVLData();
    loadAPYData();
  }, []);

  const renderContent = () => {
    if (activeTab === "TVL") {
      if (loading.tvl) {
        return <LoadingSpinner />;
      }
      if (errors.tvl) {
        return <ErrorMessage message={errors.tvl} onRetry={loadTVLData} />;
      }
      return <TVLChart data={tvlData} />;
    } else {
      if (loading.apy) {
        return <LoadingSpinner />;
      }
      if (errors.apy) {
        return <ErrorMessage message={errors.apy} onRetry={loadAPYData} />;
      }
      return <APYChart data={apyData} />;
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Loan Statistics
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            View Total Value Locked (TVL) and Annual Percentage Yield (APY) trends
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          {renderContent()}
        </div>
      </div>
    </main>
  );
}

