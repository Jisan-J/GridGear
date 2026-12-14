
import Image from "next/image";

import { EquipmentDataType } from "@/lib/eqtype";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

import {
    MapPin,
    Package,
    CalendarDays,
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Clock,
    Zap,
} from "lucide-react";


const EquipmentDetails = ({
    equipment,
}: {
    equipment: EquipmentDataType;
}) => {

    const isAvailable = equipment.status === "approved";

    return (
        <section className="min-h-screen bg-[#09090B] py-10">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

                    {/* LEFT SIDE - EQUIPMENT DETAILS */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Main Equipment Card */}
                        <Card className="overflow-hidden bg-[#1B1628]/80 border-white/10 rounded-2xl">

                            <CardContent className="p-4 sm:p-6 space-y-6">

                                {/* Equipment Image */}
                                <div className="relative w-full h-64 sm:h-80 lg:h-[380px] overflow-hidden rounded-xl bg-[#272044]">

                                    <Image
                                        src={equipment.image}
                                        alt={equipment.name}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 66vw"
                                        className="object-cover"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                                </div>


                                {/* Category and Status */}
                                <div className="flex flex-wrap items-center gap-2">

                                    <Badge className="bg-purple-500/10 text-purple-300 border border-purple-400/20">
                                        {equipment.category}
                                    </Badge>

                                    <Badge className={
                                        isAvailable
                                            ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                                            : "bg-amber-500/10 text-amber-300 border border-amber-400/20"
                                    }>
                                        {isAvailable ? "Available" : equipment.status}
                                    </Badge>

                                    <Badge className="bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                                        {equipment.rentalType} Rental
                                    </Badge>

                                </div>


                                {/* Equipment Name */}
                                <div className="space-y-2">

                                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                                        {equipment.name}
                                    </h1>

                                    <p className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                                        <MapPin size={16} className="text-cyan-400 shrink-0" />
                                        {equipment.location}
                                    </p>

                                </div>


                                <div className="border-t border-white/10" />


                                {/* Description */}
                                <div className="space-y-3">

                                    <h2 className="text-lg font-bold text-white">
                                        Description
                                    </h2>

                                    <p className="text-sm sm:text-base leading-7 text-[#A1A1AA]">
                                        {equipment.description}
                                    </p>

                                </div>


                                <div className="border-t border-white/10" />


                                {/* Specifications */}
                                <div className="space-y-4">

                                    <h2 className="text-lg font-bold text-white">
                                        Equipment Specifications
                                    </h2>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">

                                        {/* Category */}
                                        <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4 space-y-2">
                                            <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                                Category
                                            </p>

                                            <p className="text-sm font-semibold text-white">
                                                {equipment.category}
                                            </p>
                                        </div>


                                        {/* Available Stock */}
                                        <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4 space-y-2">
                                            <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                                Available Stock
                                            </p>

                                            <p className="text-sm font-semibold text-emerald-300">
                                                {equipment.availableQuantity} Units
                                            </p>
                                        </div>


                                        {/* Rental Price */}
                                        <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4 space-y-2">
                                            <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                                Rental Rate
                                            </p>

                                            <p className="text-sm font-semibold text-cyan-400">
                                                ৳{equipment.rentalPrice.toLocaleString("en-BD")} / {equipment.rentalType}
                                            </p>
                                        </div>


                                        {/* Rental Type */}
                                        <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4 space-y-2">
                                            <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                                Rental Type
                                            </p>

                                            <p className="text-sm font-semibold text-white">
                                                {equipment.rentalType}
                                            </p>
                                        </div>


                                        {/* Location */}
                                        <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4 space-y-2 sm:col-span-2 md:col-span-2">
                                            <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                                Location
                                            </p>

                                            <p className="text-sm font-semibold text-white">
                                                {equipment.location}
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                <div className="border-t border-white/10" />


                                {/* Owner Information */}
                                <div className="space-y-4">

                                    <h2 className="text-lg font-bold text-white">
                                        Owner Information
                                    </h2>

                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#09090B]/70 border border-white/10 p-4">

                                        <div className="flex items-center gap-3 min-w-0">

                                            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-purple-400/30 shrink-0">
                                                <Image
                                                    src={equipment.owner.image}
                                                    alt={equipment.owner.name}
                                                    fill
                                                    sizes="48px"
                                                    className="object-cover"
                                                />
                                            </div>

                                            <div className="min-w-0 space-y-1">

                                                <p className="font-bold text-white truncate">
                                                    {equipment.owner.name}
                                                </p>

                                                <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5 truncate">
                                                    <Mail size={13} />
                                                    {equipment.owner.email}
                                                </p>

                                                <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5">
                                                    <Phone size={13} />
                                                    {equipment.owner.phone}
                                                </p>

                                            </div>

                                        </div>

                                        <Badge className="bg-purple-500/10 text-purple-300 border border-purple-400/20 w-fit">
                                            <ShieldCheck size={13} className="mr-1" />
                                            Equipment Owner
                                        </Badge>

                                    </div>

                                </div>


                                {/* Terms and Conditions */}
                                <div className="space-y-3">

                                    <h2 className="text-lg font-bold text-white">
                                        Terms & Conditions
                                    </h2>

                                    <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4">

                                        <p className="text-sm leading-6 text-[#A1A1AA]">
                                            {equipment.termsAndConditions}
                                        </p>

                                    </div>

                                </div>

                            </CardContent>

                        </Card>

                    </div>


                    {/* RIGHT SIDE - RENTAL BOOKING */}
                    <div className="lg:col-span-1">

                        <Card className="lg:sticky lg:top-24 bg-[#1B1628]/90 border-white/10 rounded-2xl overflow-hidden">

                            <CardContent className="p-5 sm:p-6 space-y-5">

                                {/* Price */}
                                <div className="flex items-center justify-between gap-2">

                                    <div>
                                        <p className="text-2xl font-extrabold text-cyan-400">
                                            ৳{equipment.rentalPrice.toLocaleString("en-BD")}
                                        </p>

                                        <p className="text-xs text-[#A1A1AA]">
                                            Per {equipment.rentalType.toLowerCase()}
                                        </p>
                                    </div>

                                    <Badge className="bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
                                        <Zap size={12} className="mr-1" />
                                        Rent Now
                                    </Badge>

                                </div>


                                {/* Booking Notice */}
                                <div className="flex items-start gap-2 rounded-xl bg-purple-500/10 border border-purple-400/20 p-3">

                                    <ShieldCheck size={17} className="text-purple-300 shrink-0 mt-0.5" />

                                    <p className="text-xs leading-5 text-purple-200">
                                        Complete the rental information to request this equipment.
                                    </p>

                                </div>


                                {/* Rental Form */}
                                <div className="space-y-4">

                                    {/* Start Date */}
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


                                    {/* End Date */}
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


                                    {/* Quantity */}
                                    <div className="space-y-2">

                                        <label className="text-sm font-semibold text-white flex items-center gap-2">
                                            <Package size={15} className="text-cyan-400" />
                                            Quantity (Max: {equipment.availableQuantity})
                                        </label>

                                        <Input
                                            type="number"
                                            min={1}
                                            max={equipment.availableQuantity}
                                            defaultValue={1}
                                            className="bg-[#09090B]/70 border-white/15 text-white"
                                        />

                                    </div>


                                    {/* Contact Phone */}
                                    <div className="space-y-2">

                                        <label className="text-sm font-semibold text-white">
                                            Contact Phone
                                        </label>

                                        <Input
                                            type="tel"
                                            placeholder="Enter your phone number"
                                            className="bg-[#09090B]/70 border-white/15 text-white placeholder:text-[#71717A]"
                                        />

                                    </div>


                                    {/* Delivery Address */}
                                    <div className="space-y-2">

                                        <label className="text-sm font-semibold text-white">
                                            Delivery Address
                                        </label>

                                        <Textarea
                                            placeholder="Enter your delivery address..."
                                            rows={2}
                                            className="bg-[#09090B]/70 border-white/15 text-white resize-none placeholder:text-[#71717A]"
                                        />

                                    </div>


                                    {/* Special Instructions */}
                                    <div className="space-y-2">

                                        <label className="text-sm font-semibold text-white">
                                            Special Instructions (Optional)
                                        </label>

                                        <Textarea
                                            placeholder="Delivery instructions, operator needed, etc."
                                            rows={3}
                                            className="bg-[#09090B]/70 border-white/15 text-white resize-none placeholder:text-[#71717A]"
                                        />

                                    </div>

                                </div>


                                {/* Price Summary */}
                                <div className="rounded-xl bg-[#09090B]/70 border border-white/10 p-4 space-y-3">

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-[#A1A1AA]">
                                            Rental Rate
                                        </span>

                                        <span className="text-white font-medium">
                                            ৳{equipment.rentalPrice.toLocaleString("en-BD")} / {equipment.rentalType}
                                        </span>
                                    </div>

                                    <div className="border-t border-white/10" />

                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-white">
                                            Price Per Unit
                                        </span>

                                        <span className="text-xl font-extrabold text-cyan-400">
                                            ৳{equipment.rentalPrice.toLocaleString("en-BD")}
                                        </span>
                                    </div>

                                </div>


                                {/* Request Button */}
                                <Button
                                    type="button"
                                    disabled={!isAvailable || equipment.availableQuantity <= 0}
                                    className="w-full h-12 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold disabled:opacity-50"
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

                    </div>

                </div>

            </div>

        </section>
    );
};

export default EquipmentDetails;
