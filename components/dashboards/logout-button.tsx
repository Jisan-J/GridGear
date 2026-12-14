"use client";

import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth-client";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <Button
      variant="ghost"
      onClick={handleLogout}
      className="text-[#E4E4E7] hover:text-white hover:bg-white/10 font-semibold"
    >
      <FiLogOut className="mr-2" />
      Logout
    </Button>
  );
}
