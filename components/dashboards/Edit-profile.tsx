
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Pencil } from "lucide-react";

type EditProfileDialogProps = {
  user: {
    name?: string;
    image?: string | null;
    email?:string;
    phone?:number;
  };
};

export default function EditProfileDialog({
  user,
}: EditProfileDialogProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-white/15 bg-white/5 text-white hover:bg-white/10"
        >
          <Pencil className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-[#1B1628] border-white/15 text-white sm:max-w-md  my-5">

        <DialogHeader>
          <DialogTitle className="text-xl">
            Edit Profile
          </DialogTitle>

          <DialogDescription className="text-[#A1A1AA]">
            Update your personal profile information.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-5">

          {/* Profile Image */}
          <div className="flex flex-col items-center gap-3">

            <Avatar className="w-20 h-20 rounded-xl border border-white/20">
              <AvatarImage
                src={user?.image || "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"}
                alt="Profile"
                className="object-cover"
              />

              <AvatarFallback className="rounded-xl bg-purple-600 text-white text-xl">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <p className="text-xs text-[#A1A1AA]">
              Profile Picture
            </p>

          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <Input
              id="name"
              name="name"
              defaultValue={user?.name || ""}
              placeholder="Enter your full name"
              className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
            />
          </div>
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>

            <Input
              id="email"
              name="email"
              type="email"
              defaultValue={user?.email || ""}
              placeholder="Enter your full name"
              className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
            />
          </div>

        {/* Number */}
          <div className="space-y-2">
            <Label htmlFor="email">Phone</Label>

            <Input
              id="phone"
              name="phone"
              type="number"
              defaultValue={user?.phone || ""}
              placeholder="Enter your full name"
              className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
            />
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="image">Profile Image URL</Label>

            <Input
              id="image"
              name="image"
              defaultValue={user?.image || ""}
              placeholder="Enter your image URL"
              className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
            />
          </div>

         

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">

            <Button
              type="button"
              variant="outline"
              className="border-white/15 bg-transparent text-white hover:bg-white/10"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              Save Changes
            </Button>

          </div>

        </form>
      </DialogContent>
    </Dialog>
  );
}
