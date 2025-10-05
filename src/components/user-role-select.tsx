"use client";
import { UserRole } from "@/generated/prisma/wasm";
import { admin } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

// Restrict type definition to only valid roles accepted by setRole
// type UserRole = "USER" | "ADMIN" | "FIRSTC" | "SECONDC" | "THIRDC";
interface UserRoleSelectProps {
  userId: string;
  Role: UserRole;
}



export const UserRoleSelect = ({ userId, Role }: UserRoleSelectProps) => {
  
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  async function handleChange(evt: React.ChangeEvent<HTMLSelectElement>) {
    const newRole = evt.target.value as UserRole;

    const canChangeRole = await admin.hasPermission({
      permissions: {
        user: ["set-role"],
      },
    });

    if (!canChangeRole.error) {
      return toast.error("Forbidden");
    }

    await admin.setRole({
      userId,
      Role: newRole,
      fetchOptions: {
        onRequest: () => {
          setIsPending(true);
        },
        onResponse: () => {
          setIsPending(false);
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
        onSuccess: () => {
          toast.success("User role updated");
          router.refresh();
        },
      },
    });
  }

  return (
    <select
      value={Role}
      disabled={false}
      onChange={handleChange}
      className="px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
    >
      <option value="ADMIN">ADMIN</option>
      <option value="USER">USER</option>
      <option value="FIRSTC">FIRSTC</option>
      <option value="SECONDC">SECONDC</option>
      <option value="THIRDC">THIRDC</option>
    </select>
  );
};