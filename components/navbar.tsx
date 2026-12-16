"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

import { useSession } from "@/lib/auth-client"
import DropdownProfile from "./deopdown-profile"
import { FiGrid } from "react-icons/fi"

export function Navbar() {
  const { data: session, isPending } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="topbar">
      <div className="shell nav-inner">
        <Link
          href="/"
          className="brand"
          aria-label="GearGrid home"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <FiGrid size={23} className="shrink-0" aria-hidden="true" />
          </span>
          <span>
            Gear<span>Grid</span>
          </span>
        </Link>

        <nav
          id="primary-navigation"
          className={`nav-links${isMenuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/equipment/" onClick={closeMenu}>
            All Equipment
          </Link>

          {!session?.user && !isPending && (
            <Link
              href="/register/"
              className="mobile-sign-up-link"
              onClick={closeMenu}
            >
              Create an account
            </Link>
          )}
        </nav>

        <div className="nav-actions">
          {session?.user ? (
            <div className="nav-profile">
              <DropdownProfile />
            </div>
          ) : isPending ? (
            <span className="nav-auth-placeholder" aria-hidden="true" />
          ) : (
            <div className="nav-auth-actions">
              <Link
                href="/login/"
                className="nav-auth-button nav-sign-in"
                onClick={closeMenu}
              >
                Sign in
              </Link>
              <Link
                href="/register/"
                className="nav-auth-button nav-sign-up"
                onClick={closeMenu}
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          className="nav-menu-toggle"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  )
}
