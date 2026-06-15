export default function LocationSection() {
  return (
    <section id="location" className="w-full relative overflow-hidden bg-[#f5f5f5]">
      {/* 
        Container untuk Peta.
        Menggunakan tinggi yang dinamis (mobile-first) agar peta tidak terlalu memanjang di HP 
        tapi tetap luas di layar Desktop.
      */}
      <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] xl:h-[743px]">
        <img 
          src="/assets/location/map.png" 
          alt="Map location of Villa Hita" 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="lazy"
        />
      </div>
    </section>
  );
}
