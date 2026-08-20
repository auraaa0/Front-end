import Sidebar from "@/components/tenaga-medis/Sidebar";

export default function TenagaMedisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f9f9ff]">
      <Sidebar />

      <main className="flex-1 min-w-0 pl-6 pr-8 py-6">
        {children}
      </main>
    </div>
  );
}