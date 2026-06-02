import DashboardLayout from "@/layouts/DashboardLayout";
import { Sun } from "lucide-react";

export default function DroughtPage() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-2">
        Sécheresse
      </h1>

      <p className="text-gray-500 mb-8">
        Suivi des conditions de sécheresse dans l'espace CEMAC.
      </p>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-red-600">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Risque élevé
            </h3>

            <Sun className="text-red-600" />
          </div>

          <p className="text-3xl font-bold">
            Tchad
          </p>

          <p className="text-red-600 mt-2">
            Sécheresse sévère
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-amber-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Vigilance
            </h3>

            <Sun className="text-amber-500" />
          </div>

          <p className="text-3xl font-bold">
            Nord Cameroun
          </p>

          <p className="text-amber-600 mt-2">
            Conditions à surveiller
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-600">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Situation normale
            </h3>

            <Sun className="text-green-600" />
          </div>

          <p className="text-3xl font-bold">
            Gabon
          </p>

          <p className="text-green-600 mt-2">
            Aucun risque détecté
          </p>
        </div>

      </div>

      {/* Tableau */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">
            Situation régionale
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Zone</th>
              <th className="p-4 text-left">Indice</th>
              <th className="p-4 text-left">Statut</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-4">Tchad</td>
              <td className="p-4">0.81</td>
              <td className="p-4 text-red-600">Sévère</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Nord Cameroun</td>
              <td className="p-4">0.58</td>
              <td className="p-4 text-yellow-600">Vigilance</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Gabon</td>
              <td className="p-4">0.22</td>
              <td className="p-4 text-green-600">Normal</td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}