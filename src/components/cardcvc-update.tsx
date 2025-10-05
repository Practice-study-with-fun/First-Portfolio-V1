"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CreditCardIcon } from "lucide-react";
import { CardCVCUpdate } from "@/actions/cardcvc-update.action"
import { toast } from "sonner";

interface UpdateUserFcarddvcprops {
  userId: string;
  newFCVC: string;
}

export const CardCVCUpdateButton = ({ userId, newFCVC }: UpdateUserFcarddvcprops) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(newFCVC);
  const [isPending, setIsPending] = useState(false);

  async function handleSave() {
    if (value === newFCVC) {
      setIsEditing(false);
      return;
    }

    setIsPending(true);
    const res = await CardCVCUpdate({ userId, newFCVC: value });

    if (res.error) {
      toast.error(res.error);
    } else {
      toast.success(`User fcard updated to ${value} successfully`);
      setIsEditing(false);
    }
    setIsPending(false);
  }

  if (!isEditing) {
    return (
      <Button
        size="sm"
        variant="outline"
        className="w-[120px]"
        onClick={() => setIsEditing(true)}
      >
        <CreditCardIcon className="mr-2 h-4 w-4" />
        {newFCVC || "FCard"}
      </Button>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={isPending}
        className="w-[120px]"
        placeholder="Enter fcard"
      />
      <Button size="sm" onClick={handleSave} disabled={isPending}>
        Save
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => {
          setIsEditing(false);
          setValue(newFCVC);
        }}
        disabled={isPending}
      >
        Cancel
      </Button>
    </div>
  );
};

export const PlaceholderUpdateUserFCardButton = () => {
  return (
    <Button
      size="sm"
      variant="outline"
      className="w-[120px]"
      disabled
    >
      <CreditCardIcon className="mr-2 h-4 w-4" />
      FCard
    </Button>
  );
};





