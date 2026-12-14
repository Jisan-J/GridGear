
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FiArrowRight, FiUpload } from "react-icons/fi";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { authClient } from "@/lib/auth-client";
import { createEquipment } from "@/lib/action/curd-action";

export function CreateEquipment() {
const { data: session } = authClient.useSession();

const user = session?.user;
  const [category, setCategory] = useState("");
  const [rentalType, setRentalType] = useState("");

const handleCreateEquipment = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  const form = e.currentTarget; // Save form reference

  const formData = new FormData(form);
  const equipment = Object.fromEntries(formData.entries());

  const newEquipment = {
    ...equipment,
    rentalPrice: Number(equipment.rentalPrice),
    availableQuantity: Number(equipment.availableQuantity),
    category,
    rentalType,
    owner: {
      name: user?.name,
      email: user?.email,
      phone: user?.phone,
      image: user?.image,
    },
  };

  const data = await createEquipment(newEquipment);

  toast.success("Equipment posted successfully!");

  form.reset(); // Now works
  setCategory("");
  setRentalType("");
};

  return (
    <Card className="w-full border-white/15 bg-[#1B1628]/80 text-white rounded-[18px]">

      <CardHeader>
        <CardTitle className="text-xl">Post New Equipment</CardTitle>
        <p className="text-sm text-[#A1A1AA]">
          Add your equipment details and make it available for rental.
        </p>
      </CardHeader>

      <CardContent>

        <form onSubmit={handleCreateEquipment} className="space-y-6">

          {/* Equipment Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-[#22D3EE]">
              Equipment Information
            </h3>

            <div className="space-y-2">
              <Label>Equipment Name</Label>
              <Input
                name="name"
                placeholder="Hydraulic Excavator"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                name="description"
                placeholder="Describe your equipment..."
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="space-y-2 ">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-primary">
                    <SelectItem value="Construction">Construction</SelectItem>
                    <SelectItem value="Electrical">Electrical</SelectItem>
                    <SelectItem value="Industrial">Industrial</SelectItem>
                    <SelectItem value="Agriculture">Agriculture</SelectItem>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Tools">Tools</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Equipment Image URL</Label>
                <Input
                  name="image"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  required
                />
              </div>

            </div>
          </div>

          {/* Rental Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-[#22D3EE]">
              Rental Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="space-y-2">
                <Label>Rental Price (৳)</Label>
                <Input
                  name="rentalPrice"
                  type="number"
                  min="1"
                  placeholder="8500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Rental Type</Label>
                <Select value={rentalType} onValueChange={setRentalType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select rental type" />
                  </SelectTrigger>
                  <SelectContent className="bg-primary">
                    <SelectItem value="Hourly">Hourly</SelectItem>
                    <SelectItem value="Daily">Daily</SelectItem>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Available Quantity</Label>
                <Input
                  name="availableQuantity"
                  type="number"
                  min="1"
                  placeholder="3"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  name="location"
                  placeholder="Dhaka, Bangladesh"
                  required
                />
              </div>

            </div>
          </div>



          {/* Terms */}
          <div className="space-y-2">
            <Label>Terms and Conditions</Label>
            <Textarea
              name="termsAndConditions"
              placeholder="Enter rental terms and conditions..."
              rows={4}
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white"
            disabled={!category || !rentalType}
          >
            <FiUpload className="mr-2" />
            Submit Equipment
            <FiArrowRight className="ml-2" />
          </Button>

          <p className="text-center text-xs text-[#A1A1AA]">
            Your equipment will be submitted for admin approval.
          </p>

        </form>
      </CardContent>
    </Card>
  );
}
