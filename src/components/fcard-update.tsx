"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CreditCardIcon } from "lucide-react";
import { updateUserFCardAction } from  "@/actions/fcard-update.action"
import { toast } from "sonner";
import { any } from "better-auth";

interface UpdateUserFCardButtonProps {
  userId: string;
  currentFCard: string;
}

export const UpdateUserFCardButton = ({ userId, currentFCard }: UpdateUserFCardButtonProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(currentFCard);
  const [isPending, setIsPending] = useState(false);

  async function handleSave() {
    if (value === currentFCard) {
      setIsEditing(false);
      return;
    }

    setIsPending(true);
    const res = await updateUserFCardAction({ userId, newFCard: value });

    
  }

  if (!isEditing) {
    return (
      <Button
        size="sm"
        variant="outline"
        className="max-w-fit"
        onClick={() => setIsEditing(true)}
      >
        <CreditCardIcon className="mr-2 h-4 w-4" />
        {currentFCard || "FCard"}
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
          setValue(currentFCard);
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
      className="max-w-fit"
      disabled
    >
      <CreditCardIcon className="mr-2 h-4 w-4" />
      FCard
    </Button>
  );
};