export default function Menu() {
  return (
    <section className="py-24 bg-white dark:bg-[#1a0c10]" id="menu">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Nuestro Menú
          </h2>
          <div className="flex justify-center gap-4 mt-8 flex-wrap">
            <button className="bg-primary text-white px-8 py-2 rounded-full font-bold shadow-lg shadow-primary/20">
              Clásicas
            </button>
            <button className="bg-primary/10 text-primary hover:bg-primary/20 px-8 py-2 rounded-full font-bold transition-colors">
              Especiales
            </button>
            <button className="bg-primary/10 text-primary hover:bg-primary/20 px-8 py-2 rounded-full font-bold transition-colors">
              Para Picar
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Product Card 1 */}
          <div className="bg-background-light dark:bg-background-dark/50 rounded-xl overflow-hidden border border-primary/10 group">
            <div className="relative h-64 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Delicious pepperoni pizza with melted cheese"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnMqbmpRxgVd4p6xVNvqrdeegiCuieULg9x-0dt89yRQ4VXVjQdNcyshoq0jJWeeYZtM9bhuPjzEkcZhnYWTTqumFgn2QsqGmA5n4Vu5vPGhVd_78CmzZhmsu1ZXz4GbVk5PIyd0c3bynvi6jqVDdP10k_r54i93Cv13bN4EpURCnBTaepSedAnnR-9aIee168URq-iLe0xJGiTCu-zIxTwh7-_423VKt5M3sYj_nDPUzAiyemHzCNdEtqBoNNal7tmP4jx69YRcEH"
              />
              <div className="absolute top-4 right-4 bg-primary text-white font-bold px-4 py-1 rounded-full shadow-lg">
                $9.990
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3">Pepperoni Master</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                Mucho pepperoni americano, extra queso mozzarella fundido y nuestra salsa de tomate secreta.
              </p>
              <button className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-all">
                <span className="material-icons text-lg">whatsapp</span>
                Pedir por WhatsApp
              </button>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="bg-background-light dark:bg-background-dark/50 rounded-xl overflow-hidden border border-primary/10 group">
            <div className="relative h-64 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Signature supreme pizza with many meat toppings"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBixH6xRHYb1K10xyy-pemV8Bsarby08WwgmN_LWD5WfRGkcHexkibF8yLA5dvM1XVmWol658y9L8-MxFR8lKvU2PWXtXUcd3c5adKbKJlgOzgLvFNfQSmVn_F1iVmaN18l87F2Njm7TfGgUqIH6KCt-XvlnALGxmkMqPw3QNSIrHpigOH0wOSvpXyd6__wzdUN3OT2JRi--1Z9vpTc70ecFKp3eMR2qlPO3akWCiAN_NrkSax79wgCo_A4jetV5aQwafFghVoKCHU"
              />
              <div className="absolute top-4 right-4 bg-primary text-white font-bold px-4 py-1 rounded-full shadow-lg">
                $12.500
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl font-bold">Pigza Supreme</h3>
                <span className="text-xs font-bold bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded uppercase">
                  Bestseller
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                La favorita de la casa: Jamón, tocino, salchicha italiana, pimientos verdes y cebolla morada.
              </p>
              <button className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-all">
                <span className="material-icons text-lg">whatsapp</span>
                Pedir por WhatsApp
              </button>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="bg-background-light dark:bg-background-dark/50 rounded-xl overflow-hidden border border-primary/10 group">
            <div className="relative h-64 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Fresh vegetable pizza with peppers and olives"
                src=""
              />
              <div className="absolute top-4 right-4 bg-primary text-white font-bold px-4 py-1 rounded-full shadow-lg">
                $10.990
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3">La Veggie-Urban</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                Mix de vegetales frescos: Champiñones, aceitunas negras, pimiento rojo y un toque de orégano fresco.
              </p>
              <button className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-all">
                <span className="material-icons text-lg">whatsapp</span>
                Pedir por WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

