"use client"
import * as React from "react"
import { ChangePasswordForm } from "@/components/change-password-form";
import { UpdateUserForm } from "@/components/update-user-form";

interface ProfileFormsClientProps {
  userName: string;
  userImage: string | null;
}

export function ProfileFormsClient({ userName, userImage }: ProfileFormsClientProps) {
  return (
    <>
      {/* Update User Form */}
      <div className="bg-card p-6 sm:p-8 rounded-lg shadow-md border-t-4 border-primary">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Update User Details</h2>
        <UpdateUserForm
          name={userName || ""}
          image={userImage ?? ""}
        />
      </div>
      {/* Change Password Form */}
      <div className="bg-card p-6 sm:p-8 rounded-lg shadow-md border-t-4 border-destructive">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Change Password</h2>
        <ChangePasswordForm />
      </div>
    </>
  );
}