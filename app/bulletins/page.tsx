import DashboardLayout from "@/layouts/DashboardLayout";
import {
  FileText,
  Download,
  CalendarDays,
} from "lucide-react";

export default function BulletinsPage() {
  const bulletins = [
    {
      title: "Bulletin Agroclimatique Juin 2025",
      date: "Juin 2025",
      description:
        "Situation régionale des précipitations, de la sécheresse et de la végétation.",
    },
    {
      title: "Bulletin Décadaire Mai 2025",
      date: "Mai 2025",
      description:
        "Synthèse des conditions agroclimatiques observées dans l'espace CEMAC.",
    },
    {
      title: "Rapport Saisonnier 2025",
      date: "2025",
      description:
        "Analyse climatique régionale et perspectives saisonnières.",
    },
    {
      title: "Alerte Précoce Sécheresse",
      date: "Avril 2025",
      description:
        "Suivi des zones à risque et recommandations aux décideurs.",
    },
  ];

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Bulletins Agroclimatiques
      </h1>

      <p className="text-gray-500 mb-8">
        Rapports, analyses climatiques et documents
        de surveillance régionale.
      </p>

      <div className="grid gap-5">
        {bulletins.map((bulletin, index) => (
          <div
            key={index}
            className="
              bg-white
              rounded-2xl
              shadow-md
              hover:shadow-xl
              transition-all
              duration-300
              p-6
              flex
              justify-between
              items-center
            "
          >
            <div className="flex items-start gap-4">
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                "
              >
                <FileText
                  size={24}
                  className="text-blue-700"
                />
              </div>

              <div>
                <h2 className="font-semibold text-lg text-gray-800">
                  {bulletin.title}
                </h2>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <CalendarDays size={14} />
                  {bulletin.date}
                </div>

                <p className="text-gray-600 mt-2">
                  {bulletin.description}
                </p>
              </div>
            </div>

            <button
              className="
                flex
                items-center
                gap-2
                bg-blue-700
                text-white
                px-5
                py-3
                rounded-xl
                hover:bg-blue-800
                transition
              "
            >
              <Download size={18} />
              Télécharger
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}