export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-background-dark">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-60"
          alt="Close up of a cheesy delicious pizza on an urban dark table"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjO2MBLrUCvQw80PMvsDrLusqDmZJ-l5BoOt08Ii5ny_TD_OcD-OmsUQCIxqDjfwoQsFSFQD2-sEHIv63MJcga90vAxdz8q4654N94xGBxqnXFAaip717-Rl2Rr80HzTt1zhDv6tdbCC-rKoeLLu4XxUN0ayjgF_2QT6Eb-IPd0if0mGxWmpva8KakSTa5QoKBKQqthduoiAwdJqeDshRd-7eMl0H31lLOx3izAFnchjahVv73ueC2058DA8hk2gnuuDgHh3STUH6g"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/80 to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 px-4 py-1 rounded-full text-primary font-bold text-sm uppercase tracking-widest">
            <span className="material-icons text-sm">local_fire_department</span>
            Pizzas Artesanales Puente Alto
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold leading-[1.1] text-white">
            Las pizzas más <br />
            <span className="text-primary italic">chanchas</span> <br />
            de Puente.
          </h1>
          <p className="text-lg text-slate-300 max-w-lg font-medium leading-relaxed">
            Ingredientes frescos, masa madre y el toque urbano que solo Pigzas te puede dar. El bajón oficial de la comuna.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-primary text-white px-10 py-4 rounded-full font-extrabold text-lg shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
              PEDIR AHORA
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-4 rounded-full font-extrabold text-lg transition-colors border border-white/20">
              VER MENÚ
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

