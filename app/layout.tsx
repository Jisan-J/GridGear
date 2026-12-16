import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { FiGrid } from 'react-icons/fi'

import { EquipmentScrollRestoration } from '@/components/equipment-scroll-restoration'
import { Navbar } from '@/components/navbar'
import { Toaster } from '@/components/ui/sonner'

import './globals.css'

export const metadata: Metadata = {title:'GearGrid — Rent the right gear',description:'GearGrid equipment rental marketplace UI.'}

export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en"><body><div className="site">
    <EquipmentScrollRestoration />
    <Navbar />
    {children}
    <footer>
      <div className="shell footer-inner">
        <Link href="/" className="brand" aria-label="GearGrid home">
          <span className="brand-mark">
            <FiGrid size={23} className="shrink-0" aria-hidden="true" />
          </span>
          <span>
            Gear<span>Grid</span>
          </span>
        </Link>
        
        <p className="muted text-xs">© {new Date().getFullYear()} GearGrid. All rights reserved.</p>
        <div className="flex items-center gap-3" role="group" aria-label="Social media">
          <span
            className="grid size-9 place-items-center rounded-full border border-purple-400/25 bg-purple-500/10 text-purple-200"
            role="img"
            aria-label="Facebook"
          >
            <FaFacebookF aria-hidden="true" />
          </span>
          <span
            className="grid size-9 place-items-center rounded-full border border-purple-400/25 bg-purple-500/10 text-purple-200"
            role="img"
            aria-label="Instagram"
          >
            <FaInstagram aria-hidden="true" />
          </span>
          <span
            className="grid size-9 place-items-center rounded-full border border-purple-400/25 bg-purple-500/10 text-purple-200"
            role="img"
            aria-label="X"
          >
            <FaXTwitter aria-hidden="true" />
          </span>
        </div>
      </div>
    </footer>
  </div><Toaster /></body></html>
}
