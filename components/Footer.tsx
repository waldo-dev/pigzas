export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
              <span className="material-icons">savings</span>
            </div>
            <span className="text-2xl font-extrabold">PIGZAS</span>
          </div>
          <p className="text-slate-400 leading-relaxed mb-6">
            Las pizzas más chanchas de Puente Alto. Hechas con amor, fuego y mucha actitud urbana.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              href="#"
            >
              <i className="material-icons">instagram</i>
            </a>
            <a
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              href="#"
            >
              <i className="material-icons">facebook</i>
            </a>
            <a
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              href="#"
            >
              <i className="material-icons">tiktok</i>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-xl mb-6">Navegación</h4>
          <ul className="space-y-4 text-slate-400">
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Sobre Nosotros
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#menu">
                Nuestro Menú
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#promos">
                Promociones
              </a>
            </li>
            <li>
              <a className="hover:text-primary transition-colors" href="#">
                Trabaja con nosotros
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xl mb-6">Contacto</h4>
          <ul className="space-y-4 text-slate-400">
            <li className="flex items-center gap-3">
              <span className="material-icons text-primary text-sm">phone</span>
              +56 9 1234 5678
            </li>
            <li className="flex items-center gap-3">
              <span className="material-icons text-primary text-sm">email</span>
              hola@pigzas.cl
            </li>
            <li className="flex items-center gap-3">
              <span className="material-icons text-primary text-sm">location_on</span>
              Puente Alto, Chile
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xl mb-6">Eventos</h4>
          <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl">
            <p className="text-sm font-bold text-primary mb-2 uppercase tracking-wider">
              Próximo Evento
            </p>
            <p className="text-sm font-medium">Noche de Trap & Pizza en el local</p>
            <p className="text-xs text-slate-400 mt-2">Sábado 15 de Mayo - 20:00 hrs</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
        <p>© 2024 Pigzas Pizzería. Todos los derechos reservados.</p>
        <div className="flex gap-8">
          <a className="hover:text-white transition-colors" href="#">
            Términos y Condiciones
          </a>
          <a className="hover:text-white transition-colors" href="#">
            Privacidad
          </a>
        </div>
      </div>
    </footer>
  )
}

