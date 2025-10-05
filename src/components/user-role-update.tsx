"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TrashIcon } from "lucide-react";
import  { UserRoleUpdate} from "@/actions/user-role-update.action";
import { toast } from "sonner";

interface UserRoleUpdateProps {
  userId: string;
  role: string;
}

export const UserRoleUpdateButton = ({ userId, role }: UserRoleUpdateProps) => {
  const [isPending, setIsPending] = useState(false);

  async function handleClick() {
    setIsPending(true);
    const res = await UserRoleUpdate({ userId, role });

    if (res.error) {
      toast.error(res.error);
    } else {
      toast.success("User role updated successfully");
    }
    setIsPending(false);
  }

  return (
    <Button
      size="icon"
      variant="destructive"
      className="size-7 rounded-sm"
      onClick={handleClick}
      disabled={isPending}
    >
      <span className="sr-only">Update User Role</span>
      <TrashIcon />
    </Button>
  );
};
