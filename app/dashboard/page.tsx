"use client";

import DashboardLayout from "@/layouts/DashboardLayout";
import StatCard from "@/components/StatCard";
import ClimateMap from "@/components/ClimateMap";
import RainfallChart from "@/components/RainfallChart";

import {
  CloudRain,
  Sun,
  Leaf,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Tableau de bord
      </h1>

      <p className="text-gray-500 mb-8">
        Vue d'ensemble de la situation agroclimatique
        régionale.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Précipitations"
          value="245 mm"
          change="+12%"
          icon={<CloudRain size={28} />}
          color="#1565C0"
        />

        <StatCard
          title="Indice de sécheresse"
          value="0,72"
          change="-4%"
          icon={<Sun size={28} />}
          color="#A66A2C"
        />

        <StatCard
          title="Indice NDVI"
          value="0,61"
          change="+8%"
          icon={<Leaf size={28} />}
          color="#2E7D32"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <ClimateMap />
        <RainfallChart />
      </div>

    </DashboardLayout>
  );
}