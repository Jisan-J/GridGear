
"use client";

import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { updateEquipment } from "@/lib/action/curd-action";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { Pencil } from "lucide-react";


type EquipmentDataType = {
    _id: string;
    name: string;
    description: string;
    category: string;
    rentalPrice: number;
    rentalType: string;
    location: string;
    availableQuantity: number;
    image: string;
    owner: {
        name: string;
        email: string;
        phone: string;
        image: string;
    };
    termsAndConditions: string;
    status: string;
};


export default function EditEquipmentDialog({
    equipment,
}: {
    equipment: EquipmentDataType;
}) {
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const [formData, setFormData] = useState(equipment);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "rentalPrice" || name === "availableQuantity"
                    ? Number(value)
                    : value,
        }));
    };
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const updatedData = {
            name: formData.name,
            description: formData.description,
            category: formData.category,
            rentalPrice: formData.rentalPrice,
            rentalType: formData.rentalType,
            location: formData.location,
            availableQuantity: formData.availableQuantity,
            image: formData.image,
            termsAndConditions: formData.termsAndConditions,
        };

        try {
            await updateEquipment(equipment._id, updatedData);

            toast.success("Equipment updated successfully!");

            setOpen(false);

            // Updated data দেখানোর জন্য page refresh
            window.location.reload();

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(value) => {
            setOpen(value);

            if (value) {
                setFormData(equipment);
            }
        }}>

            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-purple-200 hover:text-white hover:bg-purple-500/20"
                >
                    <Pencil size={16} />
                    Edit
                </Button>
            </DialogTrigger>


            <DialogContent className="glass w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto text-white">

                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Edit Equipment
                    </DialogTitle>

                    <DialogDescription className="text-[#A1A1AA]">
                        Update your equipment information and rental details.
                    </DialogDescription>
                </DialogHeader>


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3">

                    {/* Equipment Name */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Equipment Name
                        </label>

                        <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Category */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Category
                        </label>

                        <Select
                            value={formData.category}
                            onValueChange={(value) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    category: value,
                                }))
                            }
                        >
                            <SelectTrigger className="bg-[#09090B]/70 border-white/15 text-white">
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>

                            <SelectContent className="glass">
                                <SelectItem value="Construction">Construction</SelectItem>
                                <SelectItem value="Transportation">Transportation</SelectItem>
                                <SelectItem value="Electronics">Electronics</SelectItem>
                                <SelectItem value="Technology">Technology</SelectItem>
                                <SelectItem value="Agriculture">Agriculture</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>


                    {/* Rental Price */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Rental Price (৳)
                        </label>

                        <Input
                            type="number"
                            name="rentalPrice"
                            value={formData.rentalPrice}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Rental Type */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Rental Type
                        </label>

                        <Select
                            value={formData.rentalType}
                            onValueChange={(value) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    rentalType: value,
                                }))
                            }
                        >
                            <SelectTrigger className="bg-[#09090B]/70 border-white/15 text-white">
                                <SelectValue placeholder="Select rental type" />
                            </SelectTrigger>

                            <SelectContent className="glass">
                                <SelectItem value="Hourly">Hourly</SelectItem>
                                <SelectItem value="Daily">Daily</SelectItem>
                                <SelectItem value="Weekly">Weekly</SelectItem>
                                <SelectItem value="Monthly">Monthly</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>


                    {/* Location */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Location
                        </label>

                        <Input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Available Quantity */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Available Quantity
                        </label>

                        <Input
                            type="number"
                            name="availableQuantity"
                            value={formData.availableQuantity}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Image URL */}
                    <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm text-gray-300">
                            Equipment Image URL
                        </label>

                        <Input
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Description */}
                    <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm text-gray-300">
                            Description
                        </label>

                        <Textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="bg-[#09090B]/70 border-white/15 text-white resize-none"
                        />
                    </div>


                    {/* Terms and Conditions */}
                    <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm text-gray-300">
                            Terms & Conditions
                        </label>

                        <Textarea
                            name="termsAndConditions"
                            value={formData.termsAndConditions}
                            onChange={handleChange}
                            rows={3}
                            className="bg-[#09090B]/70 border-white/15 text-white resize-none"
                        />
                    </div>

                </div>


                <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2">

                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                        className="border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white"
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={handleUpdate}
                        disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            "Save Changes"
                        )}
                    </Button>

                </DialogFooter>

            </DialogContent>

        </Dialog>
    );
}
