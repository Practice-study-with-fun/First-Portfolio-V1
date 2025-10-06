import { getServerSession } from "@/lib/auth-server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { OrdersPageClient } from "@/components/profile/OrdersPageClient";

export default async function OrdersPage() {
  const headersList = await headers();
  const session = await getServerSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  return (
    <OrdersPageClient
      userEmail={session.user.email} 
      userName={session.user.name || ""} 
    />
  );
}
