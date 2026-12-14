import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Toaster } from '@/components/ui/sonner'

import './globals.css'

export const metadata: Metadata = {title:'GearGrid — Rent the right gear',description:'GearGrid equipment rental marketplace UI.'}

export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en"><body><div className="site">
    <Navbar />
    {children}
  
  </div><Toaster /></body></html>
}
