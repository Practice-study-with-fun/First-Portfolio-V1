'use server'

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { UpdateUserFCardButton } from "@/components/fcard-update";
import { CardCVCUpdateButton } from "@/components/cardcvc-update";
import { CardEXPUpdateButton } from "@/components/cardexp-update";
import { ReturnButton } from "@/components/return-button";
// import  {CardComponent}  from "@/components/card-component"
import CardComponent from "@/components/card-component"

export default async function UserDetailsPage() {
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      fcard: true,
      cardcvc: true,
      cardexp: true,
    },
  });

  if (!user) {
    return (
      <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
        <div className="space-y-4">
          <ReturnButton href="/profile" label="Profile" />

          <h1 className="text-3xl font-bold">User Details</h1>

          <p className="p-2 rounded-md text-lg bg-red-600 text-white font-bold">
            USER NOT FOUND
          </p>
        </div>
      </div>
    );
  }

  return (
    <main>
        < CardComponent cardnum={user.fcard || 'N/A'}  cardcvc={user.cardcvc || 'N/A'} cardexp={user.cardexp || 'N/A'} user={user.name || 'N/A'}/>

    </main>
  );
}

// {user.fcard || 'N/A'}

// {user.cardcvc || 'N/A'}

// {user.cardexp || 'N/A'}