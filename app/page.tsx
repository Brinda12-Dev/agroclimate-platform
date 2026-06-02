"use client";

import DashboardLayout from "@/layouts/DashboardLayout";
import { useLanguage } from "@/lib/LanguageContext";
import { translations } from "@/lib/translations";

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <DashboardLayout>
      {/* HERO */}
      <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-700 to-sky-500 text-white p-12 shadow-xl">

        <h1 className="text-5xl font-bold mb-4">
          CAPC-AC
        </h1>

        <h2 className="text-2xl font-semibold mb-6">
          Centre d'Application et de Prévision Climatique
          pour l'Afrique Centrale
        </h2>

        <p className="max-w-4xl text-blue-100 text-lg leading-relaxed">
          Plateforme régionale de surveillance agroclimatique
          destinée au suivi des précipitations, de la
          sécheresse, de la végétation et à l'aide à la
          décision pour les pays de l'espace CEMAC.
        </p>
      </div>

      {/* MISSIONS */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold text-blue-800 mb-3">
            Précipitations
          </h3>

          <p className="text-gray-600">
            Suivi des conditions pluviométriques
            régionales et analyse des tendances.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold text-amber-700 mb-3">
            Sécheresse
          </h3>

          <p className="text-gray-600">
            Surveillance des épisodes de sécheresse
            et des risques climatiques.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold text-green-700 mb-3">
            Végétation
          </h3>

          <p className="text-gray-600">
            Observation de la dynamique de la
            végétation à travers les indices NDVI.
          </p>
        </div>

      </div>

      {/* PRESENTATION */}
      <div className="bg-white rounded-xl shadow p-8 mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          À propos de la plateforme
        </h2>

        <p className="text-gray-600 leading-relaxed">
          Cette plateforme constitue un prototype de
          visualisation et de diffusion d'informations
          agroclimatiques destiné aux décideurs,
          chercheurs et services météorologiques
          nationaux de l'Afrique centrale.
        </p>
      </div>
    </DashboardLayout>
  );
}