
"use client";

import Image from "next/image";
import Link from "next/link";

import { EquipmentDataType } from "@/lib/eqtype";
import {
    EQUIPMENT_RETURN_PATH_KEY,
    EQUIPMENT_RETURN_SCROLL_KEY,
} from "@/lib/equipment-navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
    MapPin,
    Package,
    ArrowUpRight,
} from "lucide-react";


const EquipmentCard = ({ equipment }: { equipment: EquipmentDataType }) => {

    return (
        <Card className="marketplace-equipment-card group gap-0 overflow-hidden rounded-2xl p-0 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300/50 hover:shadow-xl hover:shadow-purple-950/30">

            {/* Equipment Image */}
            <div className="relative h-44 sm:h-48 overflow-hidden bg-[#272044]">

                <Image
                    src={equipment.image}
                    alt={equipment.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Category */}
                <Badge className="absolute top-3 left-3 bg-[#09090B]/80 text-purple-200 border border-purple-400/30 backdrop-blur-md">
                    {equipment.category}
                </Badge>

                {/* Status */}
                <Badge
                    className={`absolute top-3 right-3 border backdrop-blur-md ${
                        equipment.status === "approved"
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                            : "bg-amber-500/15 text-amber-300 border-amber-400/30"
                    }`}
                >
                    {equipment.status === "approved" ? "Available" : equipment.status}
                </Badge>

                {/* Price */}
                <div className="absolute bottom-3 left-3">
                    <p className="text-white text-xl font-bold">
                        ৳{equipment.rentalPrice.toLocaleString("en-BD")}
                        <span className="text-xs font-normal text-gray-300">
                            {" "}/ {equipment.rentalType.toLowerCase()}
                        </span>
                    </p>
                </div>

            </div>


            {/* Card Content */}
            <CardContent className="p-4 space-y-3">

                {/* Name and Description */}
                <div className="space-y-2">

                    <h3 className="text-lg font-bold text-white line-clamp-1 group-hover:text-purple-300 transition-colors">
                        {equipment.name}
                    </h3>

                    <p className="text-sm text-[#A1A1AA] leading-relaxed line-clamp-2 min-h-10">
                        {equipment.description}
                    </p>

                </div>


                {/* Location and Quantity */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

                    <div className="flex items-center gap-1.5 text-[#A1A1AA] min-w-0">
                        <MapPin size={15} className="text-cyan-400 shrink-0" />
                        <span className="truncate">
                            {equipment.location}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-emerald-300 shrink-0">
                        <Package size={15} />
                        <span>{equipment.availableQuantity} units</span>
                    </div>

                </div>


                {/* Divider */}
                <div className="border-t border-white/10" />


                {/* Owner Information */}
               {/*  <div className="flex items-center justify-between gap-3">

                    <div className="flex items-center gap-2.5 min-w-0">

                        <div className="relative w-9 h-9 shrink-0 rounded-full overflow-hidden border border-purple-400/30">
                            <Image
                                src={equipment.owner.image}
                                alt={equipment.owner.name}
                                fill
                                sizes="36px"
                                className="object-cover"
                            />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-[#A1A1AA]">
                                Equipment Owner
                            </p>

                            <p className="text-sm font-semibold text-white truncate">
                                {equipment.owner.name}
                            </p>
                        </div>

                    </div>

                    <Badge variant="outline" className="text-cyan-300 border-cyan-400/20 bg-cyan-400/5 shrink-0">
                        <Clock size={12} className="mr-1" />
                        {equipment.rentalType}
                    </Badge>

                </div> */}


                {/* View Details */}
                <Button
                    asChild
                    className="w-full bg-purple-600/10 hover:bg-purple-700/30 text-white rounded-xl group/btn"
                >
                    <Link
                        href={`/equipment/${equipment._id}`}
                        onClick={(event) => {
                            if (
                                event.button !== 0 ||
                                event.metaKey ||
                                event.ctrlKey ||
                                event.shiftKey ||
                                event.altKey
                            ) {
                                return;
                            }

                            sessionStorage.setItem(
                                EQUIPMENT_RETURN_PATH_KEY,
                                window.location.pathname,
                            );
                            sessionStorage.setItem(
                                EQUIPMENT_RETURN_SCROLL_KEY,
                                String(window.scrollY),
                            );
                        }}
                    >
                        View Details

                        <ArrowUpRight
                            size={17}
                            className="ml-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                        />
                    </Link>
                </Button>

            </CardContent>

        </Card>
    );
};

export default EquipmentCard;
