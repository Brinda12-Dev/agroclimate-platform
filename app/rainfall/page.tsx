import DashboardLayout from "@/layouts/DashboardLayout";
import { CloudRain } from "lucide-react";

export default function RainfallPage() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-2">
        Précipitations
      </h1>

      <p className="text-gray-500 mb-8">
        Surveillance des cumuls pluviométriques dans l'espace CEMAC.
      </p>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-blue-600">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Moyenne régionale
            </h3>

            <CloudRain className="text-blue-600" />
          </div>

          <p className="text-4xl font-bold">
            245 mm
          </p>

          <p className="text-blue-600 mt-2">
            +12% par rapport à la normale
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-600">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Zone la plus humide
            </h3>

            <CloudRain className="text-green-600" />
          </div>

          <p className="text-3xl font-bold">
            Gabon
          </p>

          <p className="text-green-600 mt-2">
            310 mm enregistrés
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-amber-600">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Zone sous surveillance
            </h3>

            <CloudRain className="text-amber-600" />
          </div>

          <p className="text-3xl font-bold">
            Tchad
          </p>

          <p className="text-amber-600 mt-2">
            Déficit pluviométrique
          </p>
        </div>

      </div>

      {/* Tableau détaillé */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">
            Cumul des précipitations
          </h2>
        </div>

        <table className="w-full">

          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4">
                Pays
              </th>

              <th className="text-left p-4">
                Précipitations
              </th>

              <th className="text-left p-4">
                Situation
              </th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-t">
              <td className="p-4">Cameroun</td>
              <td className="p-4">245 mm</td>
              <td className="p-4 text-green-600">
                Normale
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Gabon</td>
              <td className="p-4">310 mm</td>
              <td className="p-4 text-blue-600">
                Excédentaire
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Congo</td>
              <td className="p-4">270 mm</td>
              <td className="p-4 text-green-600">
                Normale
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-4">RCA</td>
              <td className="p-4">180 mm</td>
              <td className="p-4 text-yellow-600">
                Vigilance
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Guinée Équatoriale</td>
              <td className="p-4">330 mm</td>
              <td className="p-4 text-blue-600">
                Excédentaire
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Tchad</td>
              <td className="p-4">95 mm</td>
              <td className="p-4 text-red-600">
                Déficitaire
              </td>
            </tr>

          </tbody>

        </table>
      </div>
    </DashboardLayout>
  );
}