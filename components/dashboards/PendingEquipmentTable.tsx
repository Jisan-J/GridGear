
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  approveEquipment,
  rejectEquipment,
} from "@/lib/action/curd-action";

import { EquipmentDataType } from "@/lib/eqtype";

export function PendingEquipmentTable({
  equipments,
}: {
  equipments: EquipmentDataType[];
}) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleApprove = async (id: string) => {
    setLoadingId(id);

    try {
      await approveEquipment(id);

      toast.success("Equipment approved successfully!");
      router.refresh();
    } catch (error) {
      toast.error("Failed to approve equipment");
    } finally {
      setLoadingId(null);
    }
  };

  const handleReject = async (id: string) => {
    setLoadingId(id);

    try {
      await rejectEquipment(id);

      toast.success("Equipment rejected successfully!");
      router.refresh();
    } catch (error) {
      toast.error("Failed to reject equipment");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <Card className="glass text-white rounded-[18px]">

      <CardHeader>
        <CardTitle className="text-xl">
          Pending Equipment Posts
        </CardTitle>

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
              {equipments.map((item) => (
                <TableRow
                  key={item._id}
                  className="border-white/10 hover:bg-white/5"
                >

                  {/* Equipment */}
                  <TableCell>
                    <Link
                      href={`/equipment/${item._id}`}
                      className="flex min-w-[220px] items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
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

                        <p className="text-xs font-semibold text-purple-300">
                          View details
                        </p>
                      </div>
                    </Link>
                  </TableCell>

                  {/* Owner */}
                  <TableCell>
                    <div className="min-w-[170px]">

                      <p className="text-white font-medium">
                        {item?.owner?.name}
                      </p>

                      <p className="text-xs text-[#A1A1AA]">
                        {item?.owner?.email}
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
                      ৳{item.rentalPrice?.toLocaleString()}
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
                        disabled={loadingId === item._id}
                        onClick={() => handleApprove(item._id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        {loadingId === item._id ? "Processing..." : "Approve"}
                      </Button>

                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={loadingId === item._id}
                        onClick={() => handleReject(item._id)}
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

          {equipments.length === 0 && (
            <div className="py-12 text-center text-[#A1A1AA]">
              No pending equipment found.
            </div>
          )}

        </div>
      </CardContent>
    </Card>
  );
}
