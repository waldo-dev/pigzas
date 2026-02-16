export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/30">
            <span className="material-icons text-3xl">savings</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tighter text-slate-900 dark:text-white">
            PIG<span className="text-primary">ZAS</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-semibold">
          <a className="hover:text-primary transition-colors" href="#menu">
            Menú
          </a>
          <a className="hover:text-primary transition-colors" href="#promos">
            Promos
          </a>
          <a className="hover:text-primary transition-colors" href="#ubicacion">
            Ubicación
          </a>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20 hover:scale-105">
            <span className="material-icons text-sm">whatsapp</span>
            Pedir por WhatsApp
          </button>
        </div>
      </nav>
    </header>
  )
}

