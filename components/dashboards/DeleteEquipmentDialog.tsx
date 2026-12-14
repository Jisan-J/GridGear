
"use client";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Delete } from "@/lib/action/curd-action";
import { EquipmentDataType } from "@/lib/eqtype";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function DeleteEquipmentDialog({item}:{item:EquipmentDataType}) {
      const router = useRouter();
    
  const handleReject = async () => {

    try {
      await Delete(item._id);

      toast.success("Equipment Delete successfully!");
      router.refresh();
    } catch (error) {
      toast.error("Failed to Delete equipment");
    } finally {
    }
  };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                    <Trash2 size={16} />
                    Delete
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent className="bg-[#1B1628] border-white/15 text-white">

                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Delete Equipment?
                    </AlertDialogTitle>

                    <AlertDialogDescription className="text-[#A1A1AA]">
                        Are you sure you want to delete this equipment?
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel className="bg-transparent border-white/15 text-white hover:bg-white/10 hover:text-white">
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        className="bg-red-600 text-white hover:bg-red-700" onClick={()=>handleReject()}
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>

            </AlertDialogContent>
        </AlertDialog>
    );
}
