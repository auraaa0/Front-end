import ActivityCard from "@/components/dashboard/ActivityCard";
import StatCard from "@/components/dashboard/StatCard";

import { FiCoffee, FiUser, FiUsers } from "react-icons/fi";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <StatCard title="Total Tenaga Medis" value={12} icon={FiUsers} color="#2563EB" />

        <StatCard title="Total Pasien" value={125} icon={FiUser} color="#10B981" />

        <StatCard title="Total Data Makanan" value={58} icon={FiCoffee} color="#F59E0B" />
      </div>

      <ActivityCard />
    </div>
  );
}
