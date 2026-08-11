export default function ProfilePage() {
  return (
    <div>
      <div className="max-w-[900px] overflow-hidden rounded-xl border border-[#bfd5ff] bg-white">
        {/* Informasi Profile */}
        <section className="px-9 py-7">
          <h2 className="mb-7 text-[24px] font-bold text-black">Informasi Profile</h2>

          <form className="max-w-[680px] space-y-5">
            <div className="grid grid-cols-[170px_1fr] items-center gap-5">
              <label htmlFor="nama" className="text-sm font-semibold text-[#272727]">
                Nama
              </label>

              <input
                id="nama"
                type="text"
                defaultValue="Agus Widjaja"
                className="h-11 rounded-md border border-[#a9c7ff] bg-[#edf3ff] px-4 text-sm text-[#4b5563] outline-none transition focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-[170px_1fr] items-center gap-5">
              <label htmlFor="email" className="text-sm font-semibold text-[#272727]">
                Email
              </label>

              <input
                id="email"
                type="email"
                defaultValue="Admin@gmail.com"
                className="h-11 rounded-md border border-[#a9c7ff] bg-[#edf3ff] px-4 text-sm text-[#4b5563] outline-none transition focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-[170px_1fr] gap-5 pt-1">
              <div />

              <button type="submit" className="w-fit rounded-md bg-[#4169b1] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#345796]">
                Update Profile
              </button>
            </div>
          </form>
        </section>

        {/* Pembatas */}
        <div className="border-t border-[#d7e4fa]" />

        {/* Ubah Password */}
        <section className="px-9 py-7">
          <h2 className="mb-7 text-[24px] font-bold text-black">Ubah Password</h2>

          <form className="max-w-[680px] space-y-5">
            <div className="grid grid-cols-[170px_1fr] items-center gap-5">
              <label htmlFor="passwordLama" className="text-sm font-semibold text-[#272727]">
                Password Lama
              </label>

              <input
                id="passwordLama"
                type="password"
                placeholder="Masukkan password lama"
                className="h-11 rounded-md border border-[#cbd5e1] bg-white px-4 text-sm outline-none transition placeholder:text-[#d1d5db] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-[170px_1fr] items-center gap-5">
              <label htmlFor="passwordBaru" className="text-sm font-semibold text-[#272727]">
                Password Baru
              </label>

              <input
                id="passwordBaru"
                type="password"
                placeholder="Masukkan password baru"
                className="h-11 rounded-md border border-[#cbd5e1] bg-white px-4 text-sm outline-none transition placeholder:text-[#d1d5db] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-[170px_1fr] gap-5 pt-1">
              <div />

              <button type="submit" className="w-fit rounded-md bg-[#4169b1] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#345796]">
                Update Password
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
