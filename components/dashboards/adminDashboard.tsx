import {
    FiClock,
    FiUser,
    FiActivity,
} from "react-icons/fi";
import DeleteEquipmentDialog from "./DeleteEquipmentDialog";
import { Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import EditEquipmentDialog from "./EditEquipmentDialog";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { getEquipments, getOwner, getPendingEquipments, getUsers } from "@/lib/api/equipments";
import { LogoutButton } from "@/components/dashboards/logout-button";
import { EquipmentDataType } from "@/lib/eqtype";
import { UserType } from "@/app/userType";
import RoleChangeDialog from "./RoleChangeDialog";
import EditProfileDialog from "./Edit-profile";
import { Check, X } from "lucide-react";

export default async function AdminDashboard() {
    const owners = await getOwner();
    const users = await getUsers();
    const rentals: EquipmentDataType[] = await getEquipments();
    const pendingEquipments: EquipmentDataType[] = await getPendingEquipments();

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const user = session?.user;

    return (
        <main className="min-h-screen bg-[#09090B] text-[#F4F4F5] relative overflow-clip">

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
                            Admin dashboard
                        </span>

                        <LogoutButton />

                    </div>
                </header>

                {/* Dashboard Tabs */}
                <Tabs
                    defaultValue="rentals"
                    orientation="vertical"
                    className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-5 items-start w-full"
                >

                    {/* Sidebar Navigation */}
                    <TabsList className="h-fit w-full lg:sticky lg:top-[92px] lg:self-start flex flex-col items-stretch justify-start gap-2 p-3 rounded-[20px] border border-white/15 bg-[#1B1628]/85">

                        <TabsTrigger
                            value="rentals"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5"
                        >
                            <FiClock size={21} />
                            All Equipment
                        </TabsTrigger>

                        <TabsTrigger
                            value="allOwners"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5"
                        >
                            <FiUser size={21} />
                            All Owners
                        </TabsTrigger>
                        <TabsTrigger
                            value="allUsers"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5"
                        >
                            <FiUser size={21} />
                            All Users
                        </TabsTrigger>

                        <TabsTrigger
                            value="postManagement"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5"
                        >
                            <FiActivity size={21} />
                            Post Management
                        </TabsTrigger>

                        <TabsTrigger
                            value="profile"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5"
                        >
                            <FiUser size={21} />
                            Profile
                        </TabsTrigger>

                    </TabsList>

                    {/* Right Side Content */}
                    <div className="min-w-0 w-full relative">

                        {/* All Equipment */}
                        <TabsContent
                            value="rentals"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="flex flex-col gap-4">

                                {rentals.length > 0 ? (
                                    rentals.map((rental: EquipmentDataType) => (

                                        <div
                                            key={rental._id}
                                            className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl border border-white/10 bg-[#1B1628]/80 p-4 hover:border-purple-400/40 hover:bg-[#272044]/70 transition-all duration-300"
                                        >

                                            {/* Equipment Image */}
                                            <div className="relative w-full h-44 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-xl">
                                                <Image
                                                    src={rental.image}
                                                    alt={rental.name}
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
                                                        {rental.name}
                                                    </h3>

                                                    <Badge className="bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
                                                        Approved
                                                    </Badge>

                                                    <Badge className="bg-purple-500/10 text-purple-200 border border-purple-400/20">
                                                        {rental.category}
                                                    </Badge>

                                                </div>

                                                {/* Location */}
                                                <p className="text-sm text-[#A1A1AA] truncate">
                                                    Location: {rental.location}
                                                </p>

                                                {/* Price and Stock */}
                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">

                                                    <p className="font-semibold text-cyan-400">
                                                        ৳{rental.rentalPrice}
                                                        <span className="text-xs text-[#A1A1AA] font-normal">
                                                            {" "}/ {rental.rentalType.toLowerCase()}
                                                        </span>
                                                    </p>

                                                    <span className="hidden sm:block text-white/30">•</span>

                                                    <p className="text-emerald-300 font-medium">
                                                        Available Stock: {rental.availableQuantity} units
                                                    </p>

                                                </div>

                                                {/* Owner */}
                                                <p className="text-xs text-[#A1A1AA]">
                                                    Owner: {rental.owner.name}
                                                </p>

                                            </div>

                                            {/* View Details */}

                                            {/* Action Buttons */}
                                            <div className="flex flex-row sm:flex-col lg:flex-row gap-2 sm:justify-center shrink-0">

                                                {/* Edit Button */}
                                                <EditEquipmentDialog equipment={rental} />

                                                {/* Delete Dialog */}
                                                <DeleteEquipmentDialog />

                                            </div>


                                        </div>

                                    ))
                                ) : (

                                    <div className="text-center py-16 rounded-2xl border border-white/10 bg-[#1B1628]/80">
                                        <p className="text-[#A1A1AA]">
                                            No equipment found.
                                        </p>
                                    </div>

                                )}

                            </div>
                        </TabsContent>

                        {/* Post Management */}
                        <TabsContent
                            value="postManagement"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <Card className="bg-[#1B1628]/80 border-white/15 text-white rounded-[18px]">
                                <CardHeader>
                                    <CardTitle className="text-xl">Pending Equipment Posts</CardTitle>
                                    <CardDescription className="text-[#A1A1AA]">
                                        Review and manage equipment submitted by owners.
                                    </CardDescription>
                                </CardHeader>

                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow className="border-white/15 hover:bg-transparent">
                                                    <TableHead className="text-[#A1A1AA]">Equipment</TableHead>
                                                    <TableHead className="text-[#A1A1AA]">Owner</TableHead>
                                                    <TableHead className="text-[#A1A1AA]">Category</TableHead>
                                                    <TableHead className="text-[#A1A1AA]">Price</TableHead>
                                                    <TableHead className="text-[#A1A1AA] text-right">
                                                        Actions
                                                    </TableHead>
                                                </TableRow>
                                            </TableHeader>

                                            <TableBody>
                                                {pendingEquipments.map((item: EquipmentDataType) => (
                                                    <TableRow
                                                        key={item._id}
                                                        className="border-white/10 hover:bg-white/5"
                                                    >
                                                        {/* Equipment */}
                                                        <TableCell>
                                                            <div className="flex items-center gap-3 min-w-[220px]">
                                                                <Image
                                                                    src={item.image}
                                                                    alt={item.name}
                                                                    width={48}
                                                                    height={48}
                                                                    className="w-12 h-12 rounded-lg object-cover border border-white/10"
                                                                />
                                                                <div>
                                                                    <p className="text-white font-medium">
                                                                        {item.name}
                                                                    </p>
                                                                    <p className="text-xs text-[#A1A1AA]">
                                                                        {item.location}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </TableCell>

                                                        {/* Owner */}
                                                        <TableCell>
                                                            <div className="min-w-[170px]">
                                                                <p className="text-white font-medium">
                                                                    {item.owner.name}
                                                                </p>
                                                                <p className="text-xs text-[#A1A1AA]">
                                                                    {item.owner.email}
                                                                </p>
                                                            </div>
                                                        </TableCell>

                                                        {/* Category */}
                                                        <TableCell>
                                                            <span className="text-sm text-[#C4B5FD]">
                                                                {item.category}
                                                            </span>
                                                        </TableCell>

                                                        {/* Price */}
                                                        <TableCell>
                                                            <p className="text-white font-semibold">
                                                                ৳{item.rentalPrice.toLocaleString()}
                                                            </p>
                                                            <p className="text-xs text-[#A1A1AA]">
                                                                / {item.rentalType}
                                                            </p>
                                                        </TableCell>

                                                        {/* Actions */}
                                                        <TableCell>
                                                            <div className="flex justify-end gap-2 min-w-[180px]">
                                                                <Button
                                                                    size="sm"
                                                                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                                                                >
                                                                    <Check className="w-4 h-4 mr-1" />
                                                                    Approve
                                                                </Button>

                                                                <Button
                                                                    size="sm"
                                                                    variant="destructive"
                                                                >
                                                                    <X className="w-4 h-4 mr-1" />
                                                                    Reject
                                                                </Button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>

                                        {pendingEquipments.length === 0 && (
                                            <div className="py-12 text-center text-[#A1A1AA]">
                                                No pending equipment found.
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* All Owners */}
                        <TabsContent
                            value="allOwners"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="rounded-[18px] border border-white/15 bg-[#1B1628]/80 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <Table className="w-full">

                                        <TableHeader>
                                            <TableRow className="border-b border-white/15 hover:bg-transparent">
                                                <TableHead className="text-[#E4E4E7]">Image</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Name</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Email</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Role</TableHead>
                                            </TableRow>
                                        </TableHeader>

                                        <TableBody>
                                            {owners.length > 0 ? (
                                                owners.map((owner: UserType) => (
                                                    <TableRow key={owner._id}>

                                                        <TableCell>
                                                            <Image
                                                                src={owner.image}
                                                                alt={owner.name}
                                                                width={40}
                                                                height={40}
                                                                className="w-10 h-10 rounded-full object-cover"
                                                            />
                                                        </TableCell>

                                                        <TableCell className="font-semibold text-[#F4F4F5]">
                                                            {owner.name}
                                                        </TableCell>

                                                        <TableCell className="text-[#E4E4E7]">
                                                            {owner.email}
                                                        </TableCell>

                                                        {/* Role Dropdown */}
                                                        <TableCell>
                                                            <RoleChangeDialog role={owner.role} />
                                                        </TableCell>

                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={4}
                                                        className="text-center py-10 text-[#A1A1AA]"
                                                    >
                                                        No owners found.
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>

                                    </Table>
                                </div>
                            </div>
                        </TabsContent>
                        {/* All Users */}
                        <TabsContent
                            value="allUsers"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="rounded-[18px] border border-white/15 bg-[#1B1628]/80 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <Table className="w-full">

                                        <TableHeader>
                                            <TableRow className="border-b border-white/15 hover:bg-transparent">
                                                <TableHead className="text-[#E4E4E7]">Image</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Name</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Email</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Role</TableHead>
                                            </TableRow>
                                        </TableHeader>

                                        <TableBody>
                                            {users.length > 0 ? (
                                                users.map((user: UserType) => (
                                                    <TableRow key={user._id}>

                                                        <TableCell>
                                                            <Image
                                                                src={user?.image || "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"}
                                                                alt={user.name}
                                                                width={40}
                                                                height={40}
                                                                className="w-10 h-10 rounded-full object-cover"
                                                            />
                                                        </TableCell>

                                                        <TableCell className="font-semibold text-[#F4F4F5]">
                                                            {user.name}
                                                        </TableCell>

                                                        <TableCell className="text-[#E4E4E7]">
                                                            {user.email}
                                                        </TableCell>

                                                        {/* Role Dropdown */}
                                                        <TableCell>
                                                            <RoleChangeDialog role={user.role} />
                                                        </TableCell>

                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={4}
                                                        className="text-center py-10 text-[#A1A1AA]"
                                                    >
                                                        No users found.
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>

                                    </Table>
                                </div>
                            </div>
                        </TabsContent>

                        {/* Profile */}
                        <TabsContent
                            value="profile"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="bg-[#1B1628]/80 border-white/15 text-white rounded-[18px]">

                                <CardContent className="p-8 space-y-5">
                                    <div>
                                        <Image
                                            className="rounded-6xl"
                                            src={`${user?.image}`}
                                            width={60}
                                            height={60}
                                            alt="profile"
                                        >

                                        </Image>
                                    </div>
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
                                <div className="absolute top-4 right-4">
                                    <EditProfileDialog user={{ name: user?.name, image: user?.image, email: user?.email }} />

                                </div>

                            </Card>

                        </TabsContent>

                    </div>

                </Tabs>

            </div>

        </main>
    );
}
