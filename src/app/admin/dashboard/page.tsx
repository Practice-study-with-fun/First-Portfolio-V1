import {
  DeleteUserButton,
  PlaceholderDeleteUserButton,
} from "@/components/delete-user-button";
import { UpdateUserRoleButton } from "@/components/update-user-role-buttob";
import { ReturnButton } from "@/components/return-button";
import { UserRoleSelect } from "@/components/user-role-select";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { CardEXPUpdateButton } from "@/components/cardexp-update"
import { User } from "lucide-react";
import { UpdateUserFCardButton } from "@/components/fcard-update";
import { prisma } from "@/lib/prisma";
import { CardCVCUpdateButton } from "@/components/cardcvc-update"

type UserRole = "USER" | "ADMIN" | "FIRSTC" | "SECONDC" | "THIRDC";
type fcard = string;

export default async function Page() {
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  if (session.user.role !== "ADMIN") {
    return (
      <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
        <div className="space-y-4">
          <ReturnButton href="/profile" label="Profile" />

          <h1 className="text-3xl font-bold">Admin Dashboard</h1>

          <p className="p-2 rounded-md text-lg bg-red-600 text-white font-bold">
            FORBIDDEN
          </p>
        </div>
      </div>
    );
  }

  const users = await prisma.user.findMany({
    orderBy: { email: 'asc' },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      updatedAt: true,
      role: true,
      fcard: true,
      cardexp:true,
      cardcvc:true,
      banned: true,
      banReason: true,
      banExpires: true,
      emailVerified: true,
      image: true,
    },
  });

  type UserDetailsType = {
    role?: string | undefined;
    banned?: boolean | null | undefined;
    banReason?: string | null | undefined;
    banExpires?: Date | null | undefined;
    id: string;
    email: string;
    emailVerified: boolean;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    image?: string | null | undefined;
    fcard?: string | null | undefined;
  }[];

  

  const usershort = users.sort((a, b) => {
    const roleOrder = { "ADMIN": 0, "FIRSTC": 1, "SECONDC": 2, "THIRDC": 3, "USER": 4 };
    return roleOrder[a.role as keyof typeof roleOrder] - roleOrder[b.role as keyof typeof roleOrder];
  });

  return (
    <div className="px-2 py-2 h-full mx-auto w-[100%] ">
      <div className="space-y-4">
        <ReturnButton href="/profile/user-details" label="Profile" />

        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <p className="p-2 rounded-md text-lg bg-green-600 text-white font-bold">
          ACCESS GRANTED
        </p>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="table-auto min-w-full max-w-full max-h-full whitespace-nowrap">
          <thead>
            <tr className="border-b text-sm text-left">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Created</th>
              <th className="px-4 py-2">Updated</th>
              <th className="px-5 py-2 text-center">Role</th>
              <th className="px-4 py-2 text-center">Delete</th>
              <th className="px-4 py-2 ">Card</th>   
              <th className="px-4 py-2 ">CVC</th>     
              <th className="px-4 py-2 ">EXP</th>           
      
            </tr>
          </thead>

          <tbody>
            {usershort.map((user) => (
              <tr key={user.id} className="border-b w-full text-sm text-left">
                <td className="px-4 py-2">{user.id.slice(0, 8)}</td>
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2">{user.createdAt.toLocaleString()}</td>
                <td className="px-4 py-2">{user.updatedAt.toLocaleString()}</td>
                <td>
                <UpdateUserRoleButton userId={user.id} currentRole={user.role as UserRole} />
                </td>
                <td className="px-4 py-2 text-center"><DeleteUserButton userId={user.id} /></td>
                <td className="px-4 w-[5%] " ><UpdateUserFCardButton userId={user.id} currentFCard={user.fcard || ''}  /></td>
                <td className="px-4 " ><CardCVCUpdateButton userId={user.id} newFCVC={user.cardcvc || ''}  /></td>
                <td className="px-4 " ><CardEXPUpdateButton userId={user.id} newFEXP={user.cardexp || ''}  /></td>

                
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

