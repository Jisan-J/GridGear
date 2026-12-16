"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"

export function EquipmentBackButton() {
  const router = useRouter()

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back()
      return
    }

    router.push("/equipment")
  }

  return (
    <Button type="button" variant="outline" onClick={handleBack}>
      <ArrowLeft aria-hidden="true" />
      Back
    </Button>
  )
}
