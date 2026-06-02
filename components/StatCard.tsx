import { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  icon: ReactNode;
  color: string;
};

export default function StatCard({
  title,
  value,
  change,
  icon,
  color,
}: StatCardProps) {
  return (
    <div
      className="
rounded-2xl
shadow-md
hover:shadow-xl
transition
duration-300
p-6
border-l-4
bg-white
"
      style={{ borderColor: color }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-600 font-medium">
          {title}
        </h3>

        <div
  style={{ color }}
  className="bg-gray-50 p-2 rounded-full"
>
          {icon}
        </div>
      </div>

      <p className="text-4xl font-bold">
        {value}
      </p>

      <p
        className="mt-3 font-medium"
        style={{ color }}
      >
        {change}
      </p>
    </div>
  );
}