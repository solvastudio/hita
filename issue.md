# Panduan Implementasi: Komponen Footer Section

Dokumen ini berisi instruksi langkah demi langkah yang **sangat detail, sangat jelas, dan mudah dipahami** untuk memperbarui komponen `FooterSection` berdasarkan desain Figma (Node 1:217). Panduan ini disusun menggunakan pendekatan **Mobile-First Design**.

## 🛠 Tech Stack & Konvensi
- **React 19+, Vite, TanStack Start**
- **Tailwind CSS v4+**

---

## 📋 Langkah 1: Persiapan Asset (Ikon Sosial Media)

1. Buat folder baru `public/assets/footer/` jika belum ada.
2. Download ikon sosial media dari Figma server lokal dan simpan ke folder tersebut:
   - **Instagram**: Simpan sebagai `public/assets/footer/instagram.png`
     - URL Sumber: `http://localhost:3845/assets/09bc775387093e924fe2ef486e40309e7e56fb1b.png`
   - **LinkedIn**: Simpan sebagai `public/assets/footer/linkedin.png`
     - URL Sumber: `http://localhost:3845/assets/d665d042f847278b531a969458ad3ce3285defd9.png`
   - **Facebook**: Simpan sebagai `public/assets/footer/facebook.png`
     - URL Sumber: `http://localhost:3845/assets/94948ab108e6e2240e93276db0c11f05aaa6e30d.png`
   - **X (Twitter)**: Simpan sebagai `public/assets/footer/x.png`
     - URL Sumber: `http://localhost:3845/assets/1d1c1ce6c57d655e4d12fd4e6981be76e93ee88f.png`
   
   *(Catatan: Anda dapat menggunakan PowerShell `Invoke-WebRequest` atau terminal `curl` untuk mengunduhnya secara otomatis)*

---

## 💻 Langkah 2: Perbarui Komponen (`FooterSection.tsx`)

1. Buka file `src/components/home/FooterSection.tsx`.
2. Ganti seluruh isi file tersebut dengan kode berikut. Kode ini telah disesuaikan agar *responsive* (tampil rapi di Mobile, Tablet, dan Desktop) menggunakan Tailwind CSS.

```tsx
export default function FooterSection() {
  return (
    <footer className="w-full bg-[#6b3a2e] text-[#f6f3ee] px-6 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1440px] flex flex-col gap-12 lg:gap-20">
        
        {/* Top Section: Logo & Links Grid */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col gap-4 lg:gap-6 lg:w-1/4">
            <h1 className="font-serif text-6xl md:text-[96px] leading-none tracking-tight">HITA</h1>
            <div className="text-lg md:text-[20px] font-medium leading-snug">
              <p>Designed for stillness.</p>
              <p>Crafted with intention.</p>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:w-3/4 lg:justify-items-end">
            
            {/* General */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">General</h3>
              <div className="flex flex-col gap-3 md:gap-4 text-base md:text-[20px] capitalize">
                <a href="#about" className="hover:text-white/70 transition-colors">About</a>
                <a href="#villas" className="hover:text-white/70 transition-colors">Our Villas</a>
                <a href="#experience" className="hover:text-white/70 transition-colors">The Experience</a>
                <a href="#amenities" className="hover:text-white/70 transition-colors">Amenities</a>
                <a href="#location" className="hover:text-white/70 transition-colors">Location</a>
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">Contact</h3>
              <div className="flex flex-col gap-3 md:gap-4 text-base md:text-[20px]">
                <a href="tel:+6289078901" className="hover:text-white/70 transition-colors">+6289078901</a>
                <a href="mailto:hitamanagement@hita.com" className="hover:text-white/70 transition-colors lowercase">hitamanagement@hita.com</a>
              </div>
            </div>

            {/* Terms */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">Terms</h3>
              <div className="flex flex-col gap-3 md:gap-4 text-base md:text-[20px] capitalize">
                <a href="#terms" className="hover:text-white/70 transition-colors">Terms</a>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-4 md:gap-8 lg:text-right">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">Address</h3>
              <div className="text-base md:text-[20px] uppercase leading-snug">
                <p>Jalan Batu Bolong</p>
                <p>95XX</p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="flex flex-col gap-8">
          {/* Social Icons */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[20px] font-medium capitalize">Sosial</h3>
            <div className="flex items-center gap-6">
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/instagram.png" alt="Instagram" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/linkedin.png" alt="LinkedIn" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/facebook.png" alt="Facebook" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/x.png" alt="X (Twitter)" className="w-full h-full object-contain" />
              </a>
            </div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/20 mt-4"></div>

          {/* Copyright */}
          <p className="text-[rgba(246,243,238,0.5)] text-sm md:text-lg uppercase tracking-wide">
            2026, HITA ALL RIGHTS RESERVED
          </p>
        </div>

      </div>
    </footer>
  );
}
```

---

## 🎨 Langkah 3: Penjelasan Layout & Styling (MOHON DIPERHATIKAN)

1. **Background & Color**: 
   - Menggunakan `bg-[#6b3a2e]` yang merupakan warna coklat gelap sesuai spesifikasi desain.
   - Header kolom menggunakan `text-[rgba(246,243,238,0.8)]` untuk memberi kontras sedikit redup, sedangkan *body text* menggunakan `text-[#f6f3ee]` agar lebih cerah dan terbaca.

2. **Mobile-First Grid Layout**:
   - Bagian atas (Logo & Link) menggunakan `flex-col` pada mobile (sehingga menumpuk vertikal), dan berubah menjadi `lg:flex-row` pada desktop.
   - Daftar link dibagi menggunakan `grid-cols-2` pada mobile (agar muat) dan menjadi `md:grid-cols-4` (sejajar 4 kolom) pada layar lebih besar.

3. **Hover States**:
   - Ditambahkan transisi halus (`hover:text-white/70` dan `hover:opacity-70`) pada tautan dan ikon sosial media untuk pengalaman UX interaktif yang lebih baik.

4. **Line Separator**:
   - Garis bawah sebelum *copyright* diimplementasikan dengan `<div className="w-full h-[1px] bg-white/20 mt-4"></div>`, menghindari penggunaan gambar SVG dari aset untuk fleksibilitas render *browser*.

---

## ✅ Langkah 4: Validasi

1. **Jalankan Build**: Lakukan pengecekan *build* dengan `npm run build` untuk memastikan tidak ada kesalahan TypeScript.
2. **Lihat di Browser**: 
   - Buka `http://localhost:3000` dan *scroll* ke bagian *footer*.
   - Ubah ukuran layar menjadi *Mobile*, lalu Tablet, lalu Layar Lebar (Desktop). Pastikan susunan kolom *grid* berubah secara adaptif dan warna latar belakang sesuai (coklat gelap).
