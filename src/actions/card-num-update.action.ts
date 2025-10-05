"use server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { APIError } from "better-auth/api";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
export async function updateUserFCardAction({ userId, newFCard }: { userId: string, newFCard: string }) {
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
                role: { not: "ADMIN" }, // Prevent updating other admins
            },
            data: {
                fcard: newFCard,
            },
        });
        revalidatePath("/admin/dashboard");
        return { success: true, error: null };
    } catch (err) {
        if (err instanceof APIError) {
            return { success: false, error: err.message };
        }
        return { success: false, error: "Internal Server Error" };
    }
}