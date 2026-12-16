"use client"

import { useState } from "react"
import {
  CalendarDays,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Zap,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { EquipmentDataType } from "@/lib/eqtype"

export function EquipmentBookingPanel({
  equipment,
}: {
  equipment: EquipmentDataType
}) {
  const [quantity, setQuantity] = useState(1)
  const isAvailable = equipment.status === "approved"
  const maxQuantity = Math.max(1, equipment.availableQuantity)
  const totalPrice = equipment.rentalPrice * quantity
  const rentalPeriod = {
    Hourly: "hour",
    Daily: "day",
    Weekly: "week",
    Monthly: "month",
  }[equipment.rentalType]

  const updateQuantity = (value: number) => {
    if (!Number.isFinite(value)) return

    setQuantity(Math.min(Math.max(Math.floor(value), 1), maxQuantity))
  }

  return (
    <Card className="equipment-booking-card lg:sticky lg:top-24 rounded-2xl overflow-hidden">
      <CardContent className="p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-2xl font-extrabold text-cyan-400">
              ৳{totalPrice.toLocaleString("en-BD")}
            </p>
            <p className="text-xs text-[#A1A1AA]">
              Total for {quantity}{" "}
              {quantity === 1 ? "unit" : "units"}
              {" "}per {rentalPeriod}
            </p>
          </div>

          <Badge className="bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
            <Zap size={12} className="mr-1" />
            Rent Now
          </Badge>
        </div>

        <div className="equipment-booking-note flex items-start gap-2 rounded-xl p-3">
          <ShieldCheck size={17} className="text-purple-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-5 text-purple-200">
            Complete the rental information to request this equipment.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white flex items-center gap-2">
              <CalendarDays size={15} className="text-cyan-400" />
              Rental Start Date
            </label>
            <Input
              type="date"
              className="bg-[#09090B]/70 border-white/15 text-white scheme-dark"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-white flex items-center gap-2">
              <CalendarDays size={15} className="text-cyan-400" />
              Rental End Date
            </label>
            <Input
              type="date"
              className="bg-[#09090B]/70 border-white/15 text-white scheme-dark"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="equipment-quantity"
              className="text-sm font-semibold text-white flex items-center gap-2"
            >
              <Package size={15} className="text-cyan-400" />
              Quantity (Max: {equipment.availableQuantity})
            </label>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Decrease quantity"
                disabled={!isAvailable || quantity <= 1}
                onClick={() => updateQuantity(quantity - 1)}
                className="size-11 shrink-0"
              >
                <Minus aria-hidden="true" />
              </Button>
              <Input
                id="equipment-quantity"
                type="number"
                min={1}
                max={equipment.availableQuantity}
                step={1}
                value={quantity}
                disabled={!isAvailable || equipment.availableQuantity < 1}
                onChange={(event) =>
                  updateQuantity(event.currentTarget.valueAsNumber)
                }
                className="bg-[#09090B]/70 border-white/15 text-center text-white"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Increase quantity"
                disabled={
                  !isAvailable || quantity >= equipment.availableQuantity
                }
                onClick={() => updateQuantity(quantity + 1)}
                className="size-11 shrink-0"
              >
                <Plus aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="equipment-contact-phone"
              className="text-sm font-semibold text-white"
            >
              Contact Phone
            </label>
            <Input
              id="equipment-contact-phone"
              type="tel"
              placeholder="Enter your phone number"
              className="bg-[#09090B]/70 border-white/15 text-white placeholder:text-[#71717A]"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="equipment-delivery-address"
              className="text-sm font-semibold text-white"
            >
              Delivery Address
            </label>
            <Textarea
              id="equipment-delivery-address"
              placeholder="Enter your delivery address..."
              rows={2}
              className="bg-[#09090B]/70 border-white/15 text-white resize-none placeholder:text-[#71717A]"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="equipment-special-instructions"
              className="text-sm font-semibold text-white"
            >
              Special Instructions (Optional)
            </label>
            <Textarea
              id="equipment-special-instructions"
              placeholder="Delivery instructions, operator needed, etc."
              rows={3}
              className="bg-[#09090B]/70 border-white/15 text-white resize-none placeholder:text-[#71717A]"
            />
          </div>
        </div>

        <div className="equipment-detail-tile equipment-price-summary rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#A1A1AA]">Rental Rate</span>
            <span className="text-white font-medium">
              ৳{equipment.rentalPrice.toLocaleString("en-BD")} /{" "}
              {equipment.rentalType}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-[#A1A1AA]">Quantity</span>
            <span className="text-white font-medium">
              {quantity} {quantity === 1 ? "unit" : "units"}
            </span>
          </div>

          <div className="border-t border-white/10" />

          <div className="flex items-center justify-between">
            <span className="font-bold text-white">
              Total per {rentalPeriod}
            </span>
            <span className="text-xl font-extrabold text-cyan-400">
              ৳{totalPrice.toLocaleString("en-BD")}
            </span>
          </div>
        </div>

        <Button
          type="button"
          disabled={!isAvailable || equipment.availableQuantity <= 0}
          className="equipment-request-button w-full h-12 rounded-xl text-white font-bold disabled:opacity-50"
        >
          <CalendarDays size={17} className="mr-2" />
          Request Rental
        </Button>

        <p className="text-center text-xs text-[#A1A1AA]">
          <ShieldCheck size={13} className="inline mr-1 text-emerald-400" />
          Secure equipment rental experience
        </p>
      </CardContent>
    </Card>
  )
}
