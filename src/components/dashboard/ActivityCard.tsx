const activities = ["Admin menambahkan data pasien.", "Admin menambahkan data makanan.", "Admin memperbarui data tenaga medis."];

export default function ActivityCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">Aktivitas Terbaru</h2>

      <div className="space-y-4">
        {activities.map((item, index) => (
          <div key={index} className="rounded-xl bg-slate-50 p-4">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
