"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();

  const today = new Date().toLocaleDateString(
    language === "fr" ? "fr-FR" : "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between shadow-sm">
      
      <div>
        <h1
          className="text-2xl font-bold"
          style={{ color: "#12306b" }}
        >
          {language === "fr"
            ? "Plateforme de surveillance agroclimatique"
            : "Agroclimatic Monitoring Platform"}
        </h1>

        <p className="text-sm text-gray-500">
          Centre Régional AGRHYMET • CAPC-AC
        </p>
      </div>

      <div className="flex items-center gap-8">

        {/* Statut système */}
        <div className="hidden md:flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>

          <span className="text-gray-600">
            {language === "fr"
              ? "Données disponibles"
              : "Data available"}
          </span>
        </div>

        {/* Date */}
        <div className="hidden lg:block text-sm text-gray-500 capitalize">
          {today}
        </div>

        {/* Langues */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => setLanguage("fr")}
            className={`px-3 py-1 rounded-md font-semibold transition ${
              language === "fr"
                ? "bg-blue-900 text-white"
                : "text-gray-500 hover:text-blue-700"
            }`}
          >
            FR
          </button>

          <button
            onClick={() => setLanguage("en")}
            className={`px-3 py-1 rounded-md font-semibold transition ${
              language === "en"
                ? "bg-blue-900 text-white"
                : "text-gray-500 hover:text-blue-700"
            }`}
          >
            EN
          </button>

        </div>
      </div>
    </header>
  );
}