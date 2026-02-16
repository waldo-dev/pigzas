export default function Location() {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark overflow-hidden" id="ubicacion">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-8">
            ¿Dónde estamos?
          </h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="material-icons">location_on</span>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">Local Físico</h4>
                <p className="text-slate-500 dark:text-slate-400">
                  Av. Concha y Toro 1234, Puente Alto, Chile
                </p>
                <p className="text-sm text-primary font-bold mt-1">
                  Cerca de Metro Las Mercedes
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="material-icons">schedule</span>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">Horarios</h4>
                <p className="text-slate-500 dark:text-slate-400">
                  Lun - Jue: 12:00 - 23:00
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Vie - Sáb: 12:00 - 01:00 (Bajón nocturno!)
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Dom: 12:00 - 22:00
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="material-icons">delivery_dining</span>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">Radio de Delivery</h4>
                <p className="text-slate-500 dark:text-slate-400">
                  Todo Puente Alto y parte de La Pintana. Consulta tu zona por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative h-[500px] rounded-xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
          <img
            className="w-full h-full object-cover"
            alt="Stylized map showing Puente Alto delivery area"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfkxPLjNcKFjRHq9WugE-nghzjHTqFwXe_IS95bfqj1vKLTxN8ZTIlBBh_Z19eUyIJ7jWKK2NyZhZbYJCOFw2P3K1UZMjsIwiK5udaBG8ZlfZk35TVdRjPKCmaJU0Xu0NLhmIuXfwJzGV0Ko-WwPUQJtJx2-fQQW8jcSLsyiocmc5KdCuA93mWB6Pz8r41zvXOoU8pguKjfwpO91W9Udxl_CwjcdwRQZnDTSdjifTDRUit2jmfitO_FTg5bbon1vXJ-e7YY6K7Dz9w"
          />
          <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75"></div>
              <div className="relative w-8 h-8 bg-primary rounded-full border-4 border-white flex items-center justify-center">
                <span className="material-icons text-white text-xs">savings</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

