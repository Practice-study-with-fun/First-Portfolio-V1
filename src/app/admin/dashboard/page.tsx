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
import { prisma } from "@/lib/prisma";
import { AdminSection } from "@/components/Adminsection";

type UserRole = "USER" | "ADMIN" | "FIRSTC" | "SECONDC" | "THIRDC";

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
          <a href="/profile" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
            ← Profile
          </a>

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

  const usershort = users.sort((a, b) => {
    const roleOrder = { "ADMIN": 0, "FIRSTC": 1, "SECONDC": 2, "THIRDC": 3, "USER": 4 };
    return roleOrder[a.role as keyof typeof roleOrder] - roleOrder[b.role as keyof typeof roleOrder];
  });

  return (
    <div className="px-2 py-2 h-full mx-auto w-full">
      <AdminSection users={usershort} />
    </div>
  );
}
