import { IconType } from "react-icons";

interface StatCardProps {
  title: string;
  value: number;
  icon: IconType;
  color: string;
}

export default function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="mt-3 text-4xl font-bold text-slate-800">{value}</h2>
        </div>

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: color }}>
          <Icon size={30} />
        </div>
      </div>
    </div>
  );
}
