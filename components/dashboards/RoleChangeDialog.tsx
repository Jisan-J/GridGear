
"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Role = "admin" | "owner" | "customer";

type Props = {
  role: Role;
};

export default function RoleChangeDialog({ role }: Props) {
  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>(role);

  const handleRoleChange = (value: Role) => {
    setSelectedRole(value);
    setOpen(true);
  };

  const handleConfirm = () => {
    // Add your role update functionality here.
    console.log("New role:", selectedRole);

    setOpen(false);
  };

  return (
    <>
      <Select
        value={role}
        onValueChange={handleRoleChange}
      >
        <SelectTrigger className="w-[130px] border-white/15 bg-primary/20 text-[#F4F4F5]">
          <SelectValue placeholder="Select role" />
        </SelectTrigger>

        <SelectContent className="border-white/15 bg-[#1B1628] text-white">
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="owner">Owner</SelectItem>
          <SelectItem value="customer">Customer</SelectItem>
        </SelectContent>
      </Select>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="border border-white/15 bg-[#1B1628] text-white">

          <AlertDialogHeader>
            <AlertDialogTitle>
              Confirm Role Change?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-[#A1A1AA]">
              Are you sure you want to change this user&apos;s role from{" "}
              <span className="font-semibold text-purple-300">
                {role}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-cyan-400">
                {selectedRole}
              </span>
              ?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white">
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleConfirm}
              className="bg-purple-600 text-white hover:bg-purple-700"
            >
              Confirm Change
            </AlertDialogAction>
          </AlertDialogFooter>

        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
