"use server";

import { UserRole } from "@/generated/prisma/";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { APIError } from "better-auth/api";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
export async function UserRoleUpdate({ userId, role }: { userId: string; role: string }) {
  // Optionally validate role here if needed
  const userRole = role as UserRole;
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) throw new Error("Unauthorized");

  if (session.user.role !== "ADMIN" || session.user.id === userId) {
    throw new Error("Forbidden");
  }

  try {
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        role: userRole,
      },
    });

    if (session.user.id === userId) {
      await auth.api.signOut({ headers: headersList });
      redirect("/auth/sign-in");
    }

    revalidatePath("/admin/dashboard");
    return { success: true, error: null };
  } catch (err) {
    if (err instanceof APIError) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Internal Server Error" };
  }
}


    