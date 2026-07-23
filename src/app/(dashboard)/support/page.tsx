"use client";

import { FormEvent, useState } from "react";
import { FiBookOpen, FiCheckCircle, FiChevronDown, FiChevronUp, FiHelpCircle, FiMail, FiMessageSquare, FiPhone, FiSend } from "react-icons/fi";

interface SupportForm {
  subject: string;
  category: string;
  message: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const initialForm: SupportForm = {
  subject: "",
  category: "",
  message: "",
};

const faqs: FAQ[] = [
  {
    id: 1,
    question: "Bagaimana cara menambahkan pasien baru?",
    answer: "Buka menu Data Pasien, lalu pilih tombol Tambah Pasien. Isi seluruh data yang diwajibkan dan tekan Simpan Data.",
  },
  {
    id: 2,
    question: "Bagaimana cara memperbarui data tenaga medis?",
    answer: "Buka menu Data Tenaga Medis, cari tenaga medis yang ingin diperbarui, kemudian tekan tombol Edit.",
  },
  {
    id: 3,
    question: "Mengapa data yang dihapus kembali setelah halaman dimuat ulang?",
    answer: "Saat ini aplikasi masih menggunakan data sementara pada frontend. Data permanen baru dapat disimpan setelah aplikasi terhubung dengan backend dan database.",
  },
  {
    id: 4,
    question: "Bagaimana cara melihat riwayat asesmen pasien?",
    answer: "Buka menu Data Pasien, lalu tekan tombol ikon mata pada pasien yang ingin dilihat. Riwayat asesmen akan tampil pada bagian bawah profil pasien.",
  },
];

export default function SupportPage() {
  const [form, setForm] = useState<SupportForm>(initialForm);
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof SupportForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (!form.subject.trim() || !form.category.trim() || !form.message.trim()) {
      setMessage("Semua kolom wajib diisi.");
      return;
    }

    console.log("Pesan support:", form);

    setMessage("Pesan berhasil dikirim. Tim support akan segera menghubungi Anda.");

    setForm(initialForm);
  };

  return (
    <div className="max-w-[1100px]">
      <div className="grid gap-8 xl:grid-cols-[1fr_0.9fr]">
        {/* Bagian kiri */}
        <div className="space-y-8">
          {/* Kontak support */}
          <section className="rounded-2xl border border-[#d6e2f4] bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6efff] text-[#4169b1]">
                <FiHelpCircle size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#172033]">Pusat Bantuan</h2>

                <p className="mt-1 text-sm text-[#64748b]">Hubungi tim support ketika mengalami kendala.</p>
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <ContactCard icon={<FiMail size={20} />} label="Email" value="support@mealplan.id" />

              <ContactCard icon={<FiPhone size={20} />} label="WhatsApp" value="0812-3456-7890" />

              <ContactCard icon={<FiMessageSquare size={20} />} label="Jam Operasional" value="Senin–Jumat, 08.00–17.00" />

              <ContactCard icon={<FiBookOpen size={20} />} label="Panduan" value="Panduan penggunaan aplikasi" />
            </div>
          </section>

          {/* Form pesan */}
          <section className="rounded-2xl border border-[#d6e2f4] bg-white p-7 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-[#172033]">Kirim Pesan</h2>

              <p className="mt-1 text-sm leading-6 text-[#64748b]">Jelaskan kendala yang dialami agar tim support dapat membantu dengan lebih cepat.</p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <FormField label="Subjek" required>
                <input type="text" value={form.subject} onChange={(event) => updateField("subject", event.target.value)} placeholder="Contoh: Kendala menambahkan pasien" className={inputClass} />
              </FormField>

              <FormField label="Kategori Kendala" required>
                <select value={form.category} onChange={(event) => updateField("category", event.target.value)} className={`${inputClass} ${!form.category ? "text-[#9ca3af]" : ""}`}>
                  <option value="">Pilih kategori</option>
                  <option value="Akun dan Login">Akun dan Login</option>
                  <option value="Data Pasien">Data Pasien</option>
                  <option value="Data Tenaga Medis">Data Tenaga Medis</option>
                  <option value="Data Makanan">Data Makanan</option>
                  <option value="Riwayat Asesmen">Riwayat Asesmen</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </FormField>

              <FormField label="Pesan" required>
                <textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Tuliskan kendala yang dialami secara lengkap" rows={6} className={`${inputClass} h-auto resize-none py-3`} />
              </FormField>

              {message && <div className={`rounded-lg px-4 py-3 text-sm ${message.includes("berhasil") ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}

              <div className="flex justify-end">
                <button type="submit" className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#4169b1] px-6 text-sm font-semibold text-white transition hover:bg-[#345796]">
                  <FiSend size={17} />
                  Kirim Pesan
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* FAQ */}
        <section className="h-fit rounded-2xl border border-[#d6e2f4] bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6efff] text-[#4169b1]">
              <FiCheckCircle size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#172033]">Pertanyaan Umum</h2>

              <p className="mt-1 text-sm text-[#64748b]">Jawaban untuk kendala yang sering ditanyakan.</p>
            </div>
          </div>

          <div className="mt-7 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div key={faq.id} className="overflow-hidden rounded-xl border border-[#dbe5f2]">
                  <button type="button" onClick={() => setOpenFaqId(isOpen ? null : faq.id)} className="flex w-full items-center justify-between gap-4 bg-white px-5 py-4 text-left transition hover:bg-[#f8fbff]">
                    <span className="text-sm font-semibold leading-6 text-[#293347]">{faq.question}</span>

                    {isOpen ? <FiChevronUp size={18} className="shrink-0 text-[#4169b1]" /> : <FiChevronDown size={18} className="shrink-0 text-[#64748b]" />}
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#e4ebf5] bg-[#f8fbff] px-5 py-4">
                      <p className="text-sm leading-6 text-[#64748b]">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

const inputClass = "h-11 w-full rounded-md border border-[#c5cbd3] bg-white px-4 text-sm text-[#263244] outline-none transition placeholder:text-[#a8adb5] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

function FormField({ label, required = false, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#293347]">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}
    </div>
  );
}

interface ContactCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function ContactCard({ icon, label, value }: ContactCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#dbe5f2] bg-[#f8fbff] p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6efff] text-[#4169b1]">{icon}</div>

      <div>
        <p className="text-xs font-medium text-[#7a8493]">{label}</p>

        <p className="mt-1 text-sm font-semibold leading-5 text-[#293347]">{value}</p>
      </div>
    </div>
  );
}
