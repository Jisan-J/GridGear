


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
import { getEquipments } from "@/lib/api/equipments";
import { LogoutButton } from "@/components/dashboards/logout-button";
import { EquipmentDataType } from "@/lib/eqtype";
import EditProfileDialog from "./Edit-profile";
import Image from "next/image";
import { UserType } from "@/app/userType";





export default async function CustomerDashboard() {

    const rentals: EquipmentDataType[] = await getEquipments();
    const session = await auth.api.getSession({ headers: await headers() });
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
                    <TabsList className="h-fit w-full lg:sticky lg:top-[92px] lg:self-start flex flex-col items-stretch justify-start gap-2 p-3 rounded-[20px] border border-white/15 bg-[#1B1628]/85">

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
                            My Rentals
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
                    <div className="min-w-0 w-full relative">

                        {/* My Rentals Content */}
                        <TabsContent
                            value="rentals"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <div className="rounded-[18px] border border-white/15 bg-[#1B1628]/80 overflow-hidden">

                                <div className="overflow-x-auto">

                                    <Table className="w-full">

                                        <TableHeader>
                                            <TableRow className="border-b border-white/15 hover:bg-transparent">

                                                <TableHead className="text-[#E4E4E7] text-base h-[53px]">
                                                    Equipment
                                                </TableHead>

                                                <TableHead className="text-[#E4E4E7] text-base">
                                                    Start date
                                                </TableHead>

                                                <TableHead className="text-[#E4E4E7] text-base">
                                                    End date
                                                </TableHead>

                                                <TableHead className="text-[#E4E4E7] text-base">
                                                    Booking date
                                                </TableHead>

                                                <TableHead className="text-[#E4E4E7] text-base">
                                                    Total
                                                </TableHead>

                                                <TableHead className="text-[#E4E4E7] text-base">
                                                    Payment
                                                </TableHead>

                                                <TableHead className="text-[#E4E4E7] text-base">
                                                    Status
                                                </TableHead>

                                            </TableRow>
                                        </TableHeader>

                                        <TableBody>

                                            {rentals.map((rental: EquipmentDataType, idx) => (
                                                <TableRow
                                                    key={idx}
                                                    className="border-b-0 hover:bg-white/[0.03] [&>*]:text-[14px]"
                                                >

                                                    <TableCell className="font-semibold text-[#F4F4F5] py-5">
                                                        {rental.name}
                                                    </TableCell>

                                                    <TableCell className="text-[#E4E4E7] whitespace-nowrap">
                                                        {rental.location}
                                                    </TableCell>

                                                    <TableCell className="text-[#E4E4E7] whitespace-nowrap">
                                                        {rental.category}
                                                    </TableCell>

                                                    <TableCell className="text-[#E4E4E7] whitespace-nowrap">
                                                        {rental.availableQuantity}
                                                    </TableCell>

                                                    <TableCell className="font-medium text-white">
                                                        {rental.rentalType}
                                                    </TableCell>

                                                    <TableCell>
                                                        <StatusBadge color="bg-emerald-300" dot="text-emerald-200 bg-emerald-500/10 border border-emerald-400/20" label={String(rental.rentalPrice)} />
                                                    </TableCell>
                                                    <TableCell >
                                                        <StatusBadge color={rental.status=='pending'?`bg-red-400`:"bg-emerald-300"} dot={rental.status=='pending'?`text-red-200 bg-red-500/10 border border-red-400/20`:"text-emerald-200 bg-emerald-500/10 border border-emerald-400/20"} label={rental.status}/>
                                                    </TableCell>



                                                </TableRow>
                                            ))}

                                        </TableBody>

                                    </Table>

                                </div>
                            </div>

                        </TabsContent>

                        {/* Favorites Content */}
                        <TabsContent
                            value="favorites"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="bg-[#1B1628]/80 border-white/15 text-white rounded-[18px]">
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

                            <Card className="bg-[#1B1628]/80 border-white/15 text-white rounded-[18px]">

                                <CardContent className="p-8 space-y-5">
                                    <div>
                                        <Image
                                            className="rounded-6xl"
                                            src={`${user?.image}` || "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"}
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
                                            Phone
                                        </p>

                                        <p className="font-semibold">
                                            {user?.phone || "Not available"}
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
                                    <EditProfileDialog user={{ name: user?.name, image: user?.image }} />

                                </div>

                            </Card>

                        </TabsContent>

                    </div>

                </Tabs>


            </div>
        </main>
    );
}


// Statistics Card Component



// Payment and Booking Status
function StatusBadge({ label, dot, color}: { label: string, color:string, dot:string }) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm ${dot} whitespace-nowrap`}>

            <span className={`w-2 h-2 rounded-full ${color}  `} />

            {label}
        </span>
    );
}
              