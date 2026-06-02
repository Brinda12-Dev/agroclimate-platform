import DashboardLayout from "@/layouts/DashboardLayout";
import { Leaf } from "lucide-react";

export default function VegetationPage() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-2">
        Végétation (NDVI)
      </h1>

      <p className="text-gray-500 mb-8">
        Surveillance de l'état de la végétation régionale.
      </p>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-700">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              NDVI moyen
            </h3>

            <Leaf className="text-green-700" />
          </div>

          <p className="text-4xl font-bold">
            0.65
          </p>

          <p className="text-green-600 mt-2">
            Bon état végétatif
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Meilleure couverture
            </h3>

            <Leaf className="text-green-500" />
          </div>

          <p className="text-3xl font-bold">
            Gabon
          </p>

          <p className="text-green-600 mt-2">
            NDVI : 0.81
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-amber-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-600">
              Sous surveillance
            </h3>

            <Leaf className="text-amber-500" />
          </div>

          <p className="text-3xl font-bold">
            Tchad
          </p>

          <p className="text-amber-600 mt-2">
            NDVI faible
          </p>
        </div>

      </div>

      {/* Tableau */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">
            Indice NDVI par pays
          </h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Pays</th>
              <th className="p-4 text-left">NDVI</th>
              <th className="p-4 text-left">État</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-4">Gabon</td>
              <td className="p-4">0.81</td>
              <td className="p-4 text-green-600">Excellent</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Cameroun</td>
              <td className="p-4">0.72</td>
              <td className="p-4 text-green-600">Bon</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">RCA</td>
              <td className="p-4">0.63</td>
              <td className="p-4 text-green-500">Normal</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">Tchad</td>
              <td className="p-4">0.43</td>
              <td className="p-4 text-amber-600">Faible</td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}