"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardEXPUpdate }  from "@/actions/cardexp-update.action"
import { CreditCardIcon } from "lucide-react";
import { toast } from "sonner";

interface UpdateUserFEXPprops {
  userId: string;
  newFEXP: string;
}

export const CardEXPUpdateButton = ({ userId, newFEXP }: UpdateUserFEXPprops) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(newFEXP);
  const [isPending, setIsPending] = useState(false);

  async function handleSave() {
    if (value === newFEXP
    ) {
      setIsEditing(false);
      return;
    }

    setIsPending(true);
    const res = await CardEXPUpdate({ userId, newFEXP: value });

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
        {newFEXP || "FCard"}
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
          setValue(newFEXP);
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





