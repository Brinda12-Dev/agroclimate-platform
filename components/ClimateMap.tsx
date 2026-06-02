"use client";

import dynamic from "next/dynamic";
import { useLanguage } from "@/lib/LanguageContext";

const ClimateMapLeaflet = dynamic(
  () => import("./ClimateMapLeaflet"),
  {
    ssr: false,
  }
);

export default function ClimateMap() {
  const { t, language } = useLanguage();

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4">
        {t.mapTitle}
      </h2>

      <div className="relative">
        <div className="h-[450px] rounded-lg overflow-hidden">
          <ClimateMapLeaflet />
        </div>

        {/* Légende */}
        <div
          className="
            absolute
            bottom-4
            right-4
            bg-white
            p-3
            rounded-lg
            shadow-lg
            text-xs
            z-[1000]
          "
        >
          <div className="font-semibold mb-2">
            {language === "fr" ? "Légende" : "Legend"}
          </div>

          <div className="flex items-center gap-2 mb-1">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <span>
              {language === "fr"
                ? "Forte pluviométrie"
                : "Heavy Rainfall"}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span>
              {language === "fr"
                ? "Conditions normales"
                : "Normal Conditions"}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span>
              {language === "fr"
                ? "Vigilance"
                : "Watch"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span>
              {language === "fr"
                ? "Sécheresse sévère"
                : "Severe Drought"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}