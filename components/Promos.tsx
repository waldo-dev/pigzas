export default function Promos() {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark" id="promos">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
              🔥 PROMOS DEL MOMENTO
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">
              Aprovecha estos combos antes de que se acaben.
            </p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:underline">
            Ver todas las promociones <span className="material-icons">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Promo 1 */}
          <div className="group relative bg-gradient-to-br from-primary to-pigza-purple rounded-xl p-8 text-white overflow-hidden shadow-xl hover:-translate-y-2 transition-transform">
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <span className="bg-white text-primary px-3 py-1 rounded-full text-xs font-black uppercase mb-4 inline-block">
                2X1 TUESDAYS
              </span>
              <h3 className="text-3xl font-extrabold mb-2">
                Martes de <br /> Chancho
              </h3>
              <p className="text-white/80 mb-6">
                Pide 2 clásicas por el precio de 1. Todo el día.
              </p>
              <div className="text-4xl font-black mb-6">$12.990</div>
              <button className="w-full bg-white text-primary py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
                Aprovechar Promo
              </button>
            </div>
          </div>

          {/* Promo 2 */}
          <div className="group relative bg-gradient-to-br from-indigo-900 to-primary rounded-xl p-8 text-white overflow-hidden shadow-xl hover:-translate-y-2 transition-transform">
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <span className="bg-white text-indigo-900 px-3 py-1 rounded-full text-xs font-black uppercase mb-4 inline-block">
                NEW ARRIVAL
              </span>
              <h3 className="text-3xl font-extrabold mb-2">
                Combo <br /> Bajonero
              </h3>
              <p className="text-white/80 mb-6">
                Pizza familiar + Sticks de Queso + Bebida 1.5L
              </p>
              <div className="text-4xl font-black mb-6">$18.500</div>
              <button className="w-full bg-white text-indigo-900 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
                Aprovechar Promo
              </button>
            </div>
          </div>

          {/* Promo 3 */}
          <div className="group relative bg-gradient-to-br from-pigza-purple to-pink-500 rounded-xl p-8 text-white overflow-hidden shadow-xl hover:-translate-y-2 transition-transform">
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <span className="bg-white text-pink-600 px-3 py-1 rounded-full text-xs font-black uppercase mb-4 inline-block">
                PARTY MODE
              </span>
              <h3 className="text-3xl font-extrabold mb-2">
                La Gran <br /> Pigza
              </h3>
              <p className="text-white/80 mb-6">
                3 Pizzas medianas a elección para el grupo.
              </p>
              <div className="text-4xl font-black mb-6">$25.990</div>
              <button className="w-full bg-white text-pink-600 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
                Aprovechar Promo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

