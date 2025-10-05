import { getServerSession } from "@/lib/auth-server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ProfileFormsClient } from "@/components/pagecomponets/Profileforms";
import { ProfileHeaderClient } from "@/components/pagecomponets/Profileheader";

export default async function Page() {
  const headersList = await headers();
  const session = await getServerSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  return (
    <div className="p-6">
      <div className="container mx-auto max-w-screen-xl grid gap-8 md:grid-cols-3 lg:grid-cols-4">
        {/* --- Left Column: Profile Info & Actions --- */}
        <div className="md:col-span-1 lg:col-span-1 flex flex-col gap-6">
          <ProfileHeaderClient 
            userName={session.user.name || ""} 
            userEmail={session.user.email} 
            userImage={session.user.image || null}
            userRole={session.user.role}
          />
        </div>
        {/* --- Right Column: Forms & Data --- */}
        <div className="md:col-span-2 lg:col-span-3 grid gap-8">
          <ProfileFormsClient 
            userName={session.user.name || ""} 
            userImage={session.user.image || null} 
          />
        </div>
      </div>
    </div>
  );
}
