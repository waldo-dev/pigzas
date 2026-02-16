import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pigzas Pizzería - Las más chanchas de Puente Alto',
  description: 'Las mejores pizzas artesanales de Puente Alto',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className="light" lang="es">
      <body className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  )
}

