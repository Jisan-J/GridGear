"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

import {
  EQUIPMENT_RETURN_PATH_KEY,
  EQUIPMENT_RETURN_SCROLL_KEY,
} from "@/lib/equipment-navigation"

export function EquipmentScrollRestoration() {
  const pathname = usePathname()

  useEffect(() => {
    const returnPath = sessionStorage.getItem(EQUIPMENT_RETURN_PATH_KEY)
    if (!returnPath) return

    if (pathname === returnPath) {
      const savedScroll = Number(
        sessionStorage.getItem(EQUIPMENT_RETURN_SCROLL_KEY),
      )

      sessionStorage.removeItem(EQUIPMENT_RETURN_PATH_KEY)
      sessionStorage.removeItem(EQUIPMENT_RETURN_SCROLL_KEY)

      if (Number.isFinite(savedScroll)) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedScroll, behavior: "instant" })
        })
      }

      return
    }

    if (!/^\/equipment\/[^/]+\/?$/.test(pathname)) {
      sessionStorage.removeItem(EQUIPMENT_RETURN_PATH_KEY)
      sessionStorage.removeItem(EQUIPMENT_RETURN_SCROLL_KEY)
    }
  }, [pathname])

  return null
}
