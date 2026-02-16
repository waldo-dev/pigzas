export default function WhatsAppButton() {
  return (
    <a
      className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
      href="https://wa.me/yournumber"
    >
      <span className="material-icons text-3xl">whatsapp</span>
      <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-lg font-bold text-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        ¡Pide aquí!
      </span>
    </a>
  )
}

