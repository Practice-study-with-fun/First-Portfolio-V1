import { getServerSession } from "@/lib/auth-server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { UserDetailsPageClient } from "@/components/profile/UserDetailsPageClient";

export default async function Page() {
  const headersList = await headers();
  const session = await getServerSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  return (
    <UserDetailsPageClient 
      userName={session.user.name || ""} 
      userEmail={session.user.email} 
      userImage={session.user.image || null}
      userRole={session.user.role}
    />
  );
}
