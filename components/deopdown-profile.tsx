"use client"

import {
    CreditCardIcon,
    LogOutIcon,
    SettingsIcon,
    UserIcon,
} from "lucide-react"
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DropdownProfile() {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const handleLogout = async () => {
        await signOut();
        router.push("/");
        router.refresh();
    };
    const { data: session, isPending } = useSession();

    const userName = session?.user?.name;
    const userEmail = session?.user?.email;
    const userImage = session?.user?.image;
    const userRole = session?.user?.role;
    console.log("Session data:", userName);

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>

                <Avatar className="cursor-pointer">
                    <AvatarImage src={`${userImage}`} alt="Profile" referrerPolicy="no-referrer" />
                    <AvatarFallback>{userName?.slice(0,2).toUpperCase()}</AvatarFallback>
                </Avatar>
{/*                 <Button >{userName}</Button>
 */}             
                
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onSelect={() => setOpen(false)}>
                    <UserIcon />
                    Profile
                </DropdownMenuItem>
                <DropdownMenuItem asChild onSelect={() => setOpen(false)}>
                    <Link href={`/dashboards/${userRole}`} className="flex items-center gap-2">
                        <CreditCardIcon />
                        Dashboard
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setOpen(false)}>
                    <SettingsIcon />
                    Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    onSelect={() => setOpen(false)}
                    onClick={handleLogout}
                    className="text-red-400"
                >
                    <LogOutIcon />
                    Sign Out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
