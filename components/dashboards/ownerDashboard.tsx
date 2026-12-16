


import type { ReactNode } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import {
    FiClock,
    FiHeart,
    FiUser,
    FiActivity,

} from "react-icons/fi";
import { IoAddCircleOutline } from "react-icons/io5";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { getEquipments, getOwnerEquipments } from "@/lib/api/equipments";
import { LogoutButton } from "@/components/dashboards/logout-button";
import { BookingDataType, EquipmentDataType } from "@/lib/eqtype";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";
import EditEquipmentDialog from "./EditEquipmentDialog";
import DeleteEquipmentDialog from "./DeleteEquipmentDialog";
import { CreateEquipment } from "./create-equipment";
import { getCustomerBookings } from "@/lib/api/booking";



// Sample rental data
/* const rentals = [
  {
    id: 1,
    equipment: "CAT 306 CR Mini Excavator",
    startDate: "Aug 12, 2026",
    endDate: "Aug 13, 2026",
    bookingDate: "Aug 7, 2026",
    total: "$570",
    payment: "Paid",
    status: "Completed",
  },
]; */

export default async function OwnerDashboard() {

    const rentals: EquipmentDataType[] = await getOwnerEquipments();
    const session = await auth.api.getSession({ headers: await headers() });
    const user = session?.user;
  

    const bookings = await getCustomerBookings(
        session?.user.email || ""
    );

    return (
        <main className="min-h-screen text-[#F4F4F5] relative overflow-clip">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.13),transparent_45%)]" />

            <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-10 lg:px-12 py-5">

                {/* Header */}
                <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-10">

                    <div>
                        <p className="text-lg font-bold tracking-[2px] text-purple-300 flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                            {user?.role}
                        </p>

                        <h1 className="text-4xl font-bold tracking-tight leading-tight">
                            Welcome, {user?.name || "Alex"}
                        </h1>

                        <p className="text-[#A1A1AA] mt-3 text-base md:text-lg">
                            Track your rentals, saved equipment, and account details.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 sm:pt-1">

                        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-4 py-2 text-sm text-purple-200">
                            Customer dashboard
                        </span>

                        <LogoutButton />

                    </div>
                </header>



                {/* Dashboard Tabs */}
                <Tabs
                    defaultValue="rentals"
                    orientation="vertical"
                    className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-5 items-start w-full"
                >

                    {/* Sidebar Navigation */}
                    <TabsList className="glass h-fit w-full lg:sticky lg:top-[92px] lg:self-start flex flex-col items-stretch justify-start gap-2 p-3 rounded-[20px]">

                        <TabsTrigger
                            value="rentals"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5"
                        >
                            <FiClock size={21} />
                            My Equipments
                        </TabsTrigger>

                        <TabsTrigger
                            value="favorites"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5"
                        >
                            <FiHeart size={21} />
                            Favorites
                        </TabsTrigger>
                        <TabsTrigger
                            value="postEquipment"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5"
                        >
                            <IoAddCircleOutline size={21} />
                            Post New Equipment
                        </TabsTrigger>


                        <TabsTrigger
                            value="bookings"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5"
                        >
                            <FiUser size={21} />
                            Bookings
                        </TabsTrigger>
                        <TabsTrigger
                            value="profile"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5"
                        >
                            <FiUser size={21} />
                            Profile
                        </TabsTrigger>

                    </TabsList>


                    {/* Right Side Content */}
                    <div className="min-w-0 w-full">

                        {/* My Rentals Content */}
                        <TabsContent
                            value="rentals"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="flex flex-col gap-4">

                                {rentals.length > 0 ? (
                                    rentals.map((rental: EquipmentDataType, idx: number) => (

                                        <div
                                            key={idx}
                                            className="dashboard-equipment-card glass group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl p-4"
                                        >

                                            <Link
                                                href={`/equipment/${rental._id}`}
                                                className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:flex-row sm:items-center sm:gap-5"
                                            >
                                                {/* Equipment Image */}
                                                <div className="relative w-full h-44 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-xl">
                                                    <Image
                                                        src={rental?.image}
                                                        alt={rental?.name}
                                                        fill
                                                        sizes="80px"
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>

                                                {/* Equipment Details */}
                                                <div className="flex-1 min-w-0 space-y-2">

                                                    {/* Name and Category */}
                                                    <div className="flex flex-wrap items-center gap-2">

                                                        <h3 className="text-base font-bold text-white">
                                                            {rental?.name}
                                                        </h3>

                                                        <Badge
                                                            className={`${rental?.status === "pending"
                                                                ? "bg-red-500/10 text-red-300 border border-red-400/20"
                                                                : rental?.status === "approved"
                                                                    ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                                                                    : "bg-gray-500/10 text-gray-300 border border-gray-400/20"
                                                                }`}
                                                        >
                                                            {rental?.status}
                                                        </Badge>

                                                        <Badge className="bg-purple-500/10 text-purple-200 border border-purple-400/20">
                                                            {rental?.category}
                                                        </Badge>

                                                    </div>

                                                    {/* Location */}
                                                    <p className="text-sm text-[#A1A1AA] truncate">
                                                        Location: {rental?.location}
                                                    </p>

                                                    {/* Price and Stock */}
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">

                                                        <p className="font-semibold text-cyan-400">
                                                            ৳{rental?.rentalPrice}
                                                            <span className="text-xs text-[#A1A1AA] font-normal">
                                                                {" "}/ {rental?.rentalType.toLowerCase()}
                                                            </span>
                                                        </p>

                                                        <span className="hidden sm:block text-white/30">•</span>

                                                        <p className="text-emerald-300 font-medium">
                                                            Available Stock: {rental?.availableQuantity} units
                                                        </p>

                                                    </div>

                                                    {/* Owner */}
                                                    <p className="text-xs text-[#A1A1AA]">
                                                        Owner: {rental?.owner.name}
                                                    </p>

                                                    <p className="text-xs font-semibold text-purple-300">
                                                        View details
                                                    </p>
                                                </div>
                                            </Link>

                                            {/* Action Buttons */}
                                            <div className="flex flex-row sm:flex-col lg:flex-row gap-2 sm:justify-center shrink-0">

                                                {/* Edit Button */}
                                                <EditEquipmentDialog equipment={rental} />

                                                {/* Delete Dialog */}
                                                <DeleteEquipmentDialog item={rental} />

                                            </div>


                                        </div>

                                    ))
                                ) : (

                                    <div className="glass text-center py-16 rounded-2xl">
                                        <p className="text-[#A1A1AA]">
                                            No equipment found.
                                        </p>
                                    </div>

                                )}

                            </div>
                        </TabsContent>
                        {/* My Rentals postEquipment */}
                        <TabsContent
                            value="postEquipment">
                            <CreateEquipment />

                        </TabsContent>


                        {/* Favorites Content */}
                        <TabsContent
                            value="favorites"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="glass text-white rounded-[18px]">
                                <CardContent className="p-8 text-[#A1A1AA]">
                                    Your saved equipment will appear here.
                                </CardContent>
                            </Card>

                        </TabsContent>


                        {/* Profile Content */}
                        <TabsContent
                            value="profile"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="glass text-white rounded-[18px]">

                                <CardContent className="p-8 space-y-5">

                                    <div>
                                        <p className="text-sm text-[#A1A1AA] mb-1">
                                            Full name
                                        </p>

                                        <p className="font-semibold">
                                            {user?.name || "Not available"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-[#A1A1AA] mb-1">
                                            Email address
                                        </p>

                                        <p className="font-semibold">
                                            {user?.email || "Not available"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-[#A1A1AA] mb-1">
                                            Account role
                                        </p>

                                        <p className="font-semibold capitalize">
                                            {user?.role || "customer"}
                                        </p>
                                    </div>

                                </CardContent>

                            </Card>

                        </TabsContent>



                        {/* Booking */}

                        
<TabsContent
    value="bookings"
    className="mt-0 w-full outline-none focus-visible:ring-0"
>
    <div className="flex flex-col gap-4">

        {bookings.length > 0 ? (
            bookings.map((booking: BookingDataType) => (

                <div
                    key={booking._id}
                    className="dashboard-equipment-card glass group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl p-4"
                >

                    {/* Equipment Image and Details */}
                    <Link
                        href={`/equipment/${booking.equipmentId}`}
                        className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl sm:flex-row sm:items-center sm:gap-5"
                    >

                        <div className="relative w-full h-44 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-xl">
                            <Image
                                src={booking.equipmentImage}
                                alt={booking.equipmentName}
                                fill
                                sizes="80px"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="flex-1 min-w-0 space-y-2">

                            {/* Name and Badges */}
                            <div className="flex flex-wrap items-center gap-2">

                                <h3 className="text-base font-bold text-white">
                                    {booking.equipmentName}
                                </h3>

                                <Badge
                                    className={`${
                                        booking.payment.status === "paid"
                                            ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                                            : "bg-amber-500/10 text-amber-300 border border-amber-400/20"
                                    }`}
                                >
                                    {booking.payment.status}
                                </Badge>

                                <Badge className="bg-purple-500/10 text-purple-200 border border-purple-400/20">
                                    {booking.rentalType}
                                </Badge>

                            </div>

                            {/* Booking Dates */}
                            <p className="text-sm text-[#A1A1AA]">
                                Rental Period: {booking.startDate} - {booking.endDate}
                            </p>

                            {/* Price and Quantity */}
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">

                                <p className="font-semibold text-cyan-400">
                                    ৳{booking.totalPrice.toLocaleString()}
                                    <span className="text-xs text-[#A1A1AA] font-normal">
                                        {" "}Total Price
                                    </span>
                                </p>

                                <span className="hidden sm:block text-white/30">•</span>

                                <p className="text-emerald-300 font-medium">
                                    Quantity: {booking.quantity} units
                                </p>

                            </div>

                            {/* Owner */}
                            <p className="text-xs text-[#A1A1AA]">
                                Owner: {booking.owner.name}
                            </p>

                            <p className="text-xs font-semibold text-purple-300">
                                View equipment details
                            </p>

                        </div>

                    </Link>

                    {/* Booking Information */}
                    <div className="flex flex-row sm:flex-col lg:flex-row gap-2 sm:justify-center shrink-0">

                        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                            <p className="text-xs text-[#A1A1AA]">
                                Booking ID
                            </p>
                            <p className="text-xs text-white font-medium">
                                #{booking._id.slice(-8)}
                            </p>
                        </div>

                    </div>

                </div>

            ))
        ) : (

            <div className="glass text-center py-16 rounded-2xl">
                <p className="text-[#A1A1AA]">
                    No bookings found.
                </p>
            </div>

        )}

    </div>
</TabsContent>

                    </div>

                </Tabs>

            </div>

        </main>
    );
}
