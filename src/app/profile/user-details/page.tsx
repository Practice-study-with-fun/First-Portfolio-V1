import { ChangePasswordForm } from "@/components/change-password-form";
import { ReturnButton } from "@/components/return-button";
import { SignOutButton } from "@/components/sign-out-button";
import { Button } from "@/components/ui/button";
import { UpdateUserForm } from "@/components/update-user-form";
import { getServerSession } from "@/lib/auth-server";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Page() {
  const headersList = await headers();
  const session = await getServerSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  // Note: userHasPermission is not available in the server utilities, 
  // so we'll check the role directly
  const FULL_POST_ACCESS = session.user.role === "ADMIN";

  return (
    <div className="bg-gray-50 min-h-screen max-w-fit p-4 sm:p-8 md:p-12 lg:p-auto lg:m-auto">
      <div className="container mx-auto max-w-screen-xl grid gap-8 md:grid-cols-3 lg:grid-cols-4">

        {/* --- Left Column: Profile Info & Actions --- */}
        <div className="md:col-span-1 lg:col-span-1 flex flex-col gap-6">
          <div className="flex justify-between gap-25 items-start">
            <ReturnButton href="/profile/cards" label="Cards" />
            <SignOutButton />
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            Profile
          </h1>

          {/* User Image or Initials */}
          {session.user.image ? (
            <img
              src={session.user.image}
              alt="User Image"
              className="size-36 border-4 border-gray-200 rounded-full object-cover shadow-lg"
            />
          ) : (
            <div className="size-36 bg-gray-200 text-gray-800 rounded-full flex items-center justify-center shadow-lg">
              <span className="uppercase text-3xl font-bold">
                {session.user.name.slice(0, 2)}
              </span>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-gray-800">
              {session.user.name}
            </h2>
            <p className="text-sm text-gray-500">{session.user.email}</p>
          </div>
          <div className="space-y-4 pt-4 border-t border-gray-200">
            {session.user.role === "ADMIN" && (
              <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md">
                <Link href="/admin/dashboard">Admin Dashboard</Link>
              </Button>
            )}
          </div>
        </div>
        {/* --- Right Column: Forms & Data --- */}
        <div className="md:col-span-2 lg:col-span-3 grid gap-8">
          {/* Update User Form */}
          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-t-4 border-blue-600">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Update User Details</h2>
            <UpdateUserForm
              name={session.user.name}
              image={session.user.image ?? ""}
            />
          </div>
          {/* Change Password Form */}
          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-t-4 border-red-600">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Change Password</h2>
            <ChangePasswordForm />
          </div>
        </div>
      </div>
    </div>
  );
}