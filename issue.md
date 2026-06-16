# Panduan Implementasi: Revisi Komponen Footer Section

Dokumen ini berisi panduan langkah demi langkah untuk memperbarui komponen `FooterSection` berdasarkan desain Figma terbaru (Node 52:239). Panduan ini menggunakan pendekatan **Mobile-First Design** untuk memastikan kecocokan tampilan di berbagai resolusi layar.

---

## 🔍 Analisis Perubahan Desain (Figma Node 52:239)

1. **Warna Latar Belakang (Background Color)**:
   - Warna latar belakang footer diubah dari `#6b3a2e` menjadi `#5e503f` (selaras dengan bagian Location).
2. **Padding Kontainer**:
   - Menambahkan padding horizontal responsif `px-6 md:px-12 lg:px-[49px]` agar sejajar secara vertikal dengan komponen layout lainnya pada landing page.
3. **Penyempurnaan Spasi & Gap**:
   - Jarak antar tautan navigasi dan elemen header disesuaikan secara dinamis agar lebih presisi.
4. **Teks Hak Cipta (Copyright)**:
   - Teks hak cipta di bagian bawah diperbarui menjadi: `"2026, solva studio ALL RIGHTS RESERVED"`.

---

## 💻 Langkah-Langkah Implementasi Kode

### Langkah 1: Buka File Komponen
Buka file `src/components/home/FooterSection.tsx` di editor Anda.

### Langkah 2: Ganti Isi File
Ganti **seluruh isi file** `FooterSection.tsx` dengan kode berikut:

```tsx
export default function FooterSection() {
  return (
    <footer className="w-full bg-[#5e503f] text-[#f6f3ee] py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-[49px] flex flex-col gap-12 lg:gap-20">
        
        {/* Bagian Atas: Grid Logo & Tautan */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
          
          {/* Logo & Slogan */}
          <div className="flex flex-col gap-4 lg:gap-6 lg:w-1/4">
            <h1 className="font-serif text-6xl md:text-[96px] leading-none tracking-tight">HITA</h1>
            <div className="text-lg md:text-[20px] font-medium leading-snug text-[#f6f3ee]">
              <p>Designed for stillness.</p>
              <p>Crafted with intention.</p>
            </div>
          </div>

          {/* Kolom Tautan Navigasi */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:w-3/4 lg:justify-items-end">
            
            {/* General */}
            <div className="flex flex-col gap-4 md:gap-[50px]">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-[20px] uppercase tracking-wider font-sans">General</h3>
              <div className="flex flex-col gap-3 md:gap-[15px] text-base md:text-[20px] capitalize">
                <a href="#about" className="hover:text-white/70 transition-colors">About</a>
                <a href="#villas" className="hover:text-white/70 transition-colors">Our Villas</a>
                <a href="#experience" className="hover:text-white/70 transition-colors">The Experience</a>
                <a href="#amenities" className="hover:text-white/70 transition-colors">Amenities</a>
                <a href="#location" className="hover:text-white/70 transition-colors">Location</a>
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4 md:gap-[50px]">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-[20px] uppercase tracking-wider font-sans">Contact</h3>
              <div className="flex flex-col gap-3 md:gap-[15px] text-base md:text-[20px]">
                <a href="tel:+6289078901" className="hover:text-white/70 transition-colors uppercase">+6289078901</a>
                <a href="mailto:hitamanagement@hita.com" className="hover:text-white/70 transition-colors lowercase break-all">hitamanagement@hita.com</a>
              </div>
            </div>

            {/* Terms */}
            <div className="flex flex-col gap-4 md:gap-[50px]">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-[20px] uppercase tracking-wider font-sans">Terms</h3>
              <div className="flex flex-col gap-3 md:gap-[15px] text-base md:text-[20px] capitalize">
                <a href="#terms" className="hover:text-white/70 transition-colors">Terms</a>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-4 md:gap-[50px] lg:text-right">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-[20px] uppercase tracking-wider font-sans">Address</h3>
              <div className="text-base md:text-[20px] uppercase leading-snug flex flex-col gap-3 md:gap-[15px]">
                <p>Jalan Batu Bolong</p>
                <p>95XX</p>
              </div>
            </div>

          </div>
        </div>

        {/* Bagian Bawah: Ikon Sosial & Hak Cipta */}
        <div className="flex flex-col gap-8">
          {/* Ikon Sosial Media */}
          <div className="flex flex-col gap-4">
            <h3 className="text-base md:text-[20px] font-medium capitalize text-[#f8fafc]">Sosial</h3>
            <div className="flex items-center gap-[40px]">
              <a href="#" className="w-[30px] h-[30px] flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/instagram.png" alt="Instagram" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-[30px] h-[30px] flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/linkedin.png" alt="LinkedIn" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-[30px] h-[30px] flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/facebook.png" alt="Facebook" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-[30px] h-[30px] flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/x.png" alt="X (Twitter)" className="w-full h-full object-contain" />
              </a>
            </div>
          </div>

          {/* Garis Pembatas */}
          <div className="w-full h-[1px] bg-white/20 mt-4"></div>

          {/* Hak Cipta */}
          <p className="text-[rgba(229,229,229,0.5)] text-sm md:text-[20px] uppercase tracking-wide">
            2026, solva studio ALL RIGHTS RESERVED
          </p>
        </div>

      </div>
    </footer>
  );
}
```

---

## 🔍 Cara Verifikasi & Pengujian

Setelah mengaplikasikan kode di atas, lakukan langkah verifikasi berikut:

1. **Jalankan Perintah Build**:
   ```bash
   npm run build
   ```
   Pastikan proses build selesai tanpa ada error TypeScript maupun error kompilasi.

2. **Periksa pada Browser**:
   - Jalankan local development server (`npm run dev`) jika belum menyala.
   - Buka `http://localhost:3000` dan gulir ke bagian paling bawah.
   - Pastikan warna latar belakang footer berubah menjadi warna kecokelatan gelap (`#5e503f`).
   - Verifikasi padding kiri-kanan pada footer sejajar rapi dengan komponen di atasnya.
   - Pastikan teks hak cipta tertulis **"2026, SOLVA STUDIO ALL RIGHTS RESERVED"** dalam format huruf kapital.

3. **Pengujian Responsif**:
   - Buka Chrome DevTools dan aktifkan Device Mode.
   - Periksa tampilan pada resolusi layar mobile (lebar ~375px - 500px). Tautan navigasi harus terbagi dengan rapi dalam grid 2 kolom, dan logo HITA tersusun dengan baik secara vertikal di atas tautan navigasi.
