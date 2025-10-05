// app/admin/users/page.js
// This is a Next.js page component that fetches and displays user information from the Django API.
// Assumes Tailwind CSS is configured in the Next.js project for styling.
// Images are fetched from the Django media server; adjust base URL if needed in production.
// Handles empty image fields by not rendering them.
// Data fetching remains server-side; interactive grid moved to client component.
import UserGrid from "@/components/user-infor";

type User = {
  id?: number | string;
  email: string;
  phone?: string;
  TransactionId?: string;
  card?: string;
  FrontImage?: string;
  BackImage?: string;
  SelfiImage?: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch('http://127.0.0.1:8000/api/user-information/', {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Failed to fetch user data');
  }
  const data = (await res.json()) as User[];
  console.log(data);
  return data;
}

export default async function UsersPage() {
  let users: User[] = [];
  try {
    users = await getUsers();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return <div className="container mx-auto p-4 text-red-500">Error loading users: {message}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">User Information Dashboard</h1>
        <UserGrid users={users} />
      </div>
    </div>
  );
}