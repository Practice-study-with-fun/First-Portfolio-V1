'use server'
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import CardComponent from "@/components/card-component"; // Import the new client component (create this file in the same directory)

type CardData = {
  cardNumber: string;
  holderName: string;
  expiryDate: string;
  cvv: string;
  cardType: string;
  bankName: string;
};

const CardPage = async () => {
  const headersList = await headers();
  
  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");
  if (session.user.role === "USER") {
    redirect('/requests')
  }

  // TODO: Fetch your cardData here on the server if needed (e.g., from a database or API)
  // For now, assuming it's null as in your original code; replace with actual data fetching
  const cardData: CardData | null = null;

  return (
    <main className='flex justify-center items-center'> {/* Fixed 'align-center' to 'items-center' and removed ml-[150%] as it seems like a typo */}
      <CardComponent cardData={cardData} />
    </main>
  );
};

export default CardPage;